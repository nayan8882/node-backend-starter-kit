import { IUser } from '../models/user.model';
import { userRepository, IUserRepository } from '../repositories/user.repository';
import {
  ServiceResponse,
  PaginationResult,
} from '../types/common.types';
import {
  NotFoundError,
  ConflictError,
  ValidationError,
} from '../types/errors.types';
import { hashPassword, comparePassword } from '../utils/helpers';
import jwt from 'jsonwebtoken';
import { jwtSecret, jwtExpire } from '../config/env.config';

/**
 * User service interface
 * Defines business logic layer methods for User entity
 */
export interface IUserService {
  createUser(userData: CreateUserDto): Promise<ServiceResponse<IUser>>;
  getUserById(id: string): Promise<ServiceResponse<IUser>>;
  getUserByEmail(email: string): Promise<ServiceResponse<IUser>>;
  getAllUsers(options: GetAllUsersOptions): Promise<ServiceResponse<PaginationResult<IUser>>>;
  updateUser(id: string, updateData: UpdateUserDto): Promise<ServiceResponse<IUser>>;
  deleteUser(id: string): Promise<ServiceResponse<void>>;
  login(email: string, password: string): Promise<ServiceResponse<{ user: IUser; token: string }>>;
}

/**
 * Create user DTO
 */
export interface CreateUserDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: 'user' | 'admin';
}

/**
 * Update user DTO
 */
export interface UpdateUserDto {
  firstName?: string;
  lastName?: string;
  role?: 'user' | 'admin';
  isActive?: boolean;
}

/**
 * Get all users options
 */
export interface GetAllUsersOptions {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

/**
 * User service implementation
 * Contains business logic for User operations
 * Follows Single Responsibility Principle
 */
export class UserService implements IUserService {
  constructor(private repository: IUserRepository = userRepository) {}

  /**
   * Create a new user
   * @param userData User data
   * @returns Service response with created user
   */
  async createUser(userData: CreateUserDto): Promise<ServiceResponse<IUser>> {
    // Check if user already exists
    const exists = await this.repository.exists(userData.email);
    if (exists) {
      throw new ConflictError('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await hashPassword(userData.password);

    // Create user
    const user = await this.repository.create({
      ...userData,
      password: hashedPassword,
    });

    return {
      success: true,
      data: user,
      message: 'User created successfully',
    };
  }

  /**
   * Get user by ID
   * @param id User ID
   * @returns Service response with user
   */
  async getUserById(id: string): Promise<ServiceResponse<IUser>> {
    const user = await this.repository.findById(id);
    
    if (!user) {
      throw new NotFoundError('User not found');
    }

    return {
      success: true,
      data: user,
    };
  }

  /**
   * Get user by email
   * @param email User email
   * @returns Service response with user
   */
  async getUserByEmail(email: string): Promise<ServiceResponse<IUser>> {
    const user = await this.repository.findByEmail(email);
    
    if (!user) {
      throw new NotFoundError('User not found');
    }

    return {
      success: true,
      data: user,
    };
  }

  /**
   * Get all users with pagination
   * @param options Query options
   * @returns Service response with paginated users
   */
  async getAllUsers(
    options: GetAllUsersOptions = {}
  ): Promise<ServiceResponse<PaginationResult<IUser>>> {
    const { page = 1, limit = 10, sort = 'createdAt', order = 'desc' } = options;

    const sortOrder = order === 'asc' ? 1 : -1;
    const sortObj: Record<string, 1 | -1> = { [sort]: sortOrder };

    const { users, total } = await this.repository.findAll({
      page,
      limit,
      sort: sortObj,
    });

    const totalPages = Math.ceil(total / limit);

    return {
      success: true,
      data: {
        items: users,
        pagination: {
          page,
          limit,
          total,
          totalPages,
        },
      },
    };
  }

  /**
   * Update user
   * @param id User ID
   * @param updateData Data to update
   * @returns Service response with updated user
   */
  async updateUser(
    id: string,
    updateData: UpdateUserDto
  ): Promise<ServiceResponse<IUser>> {
    const user = await this.repository.update(id, updateData);
    
    if (!user) {
      throw new NotFoundError('User not found');
    }

    return {
      success: true,
      data: user,
      message: 'User updated successfully',
    };
  }

  /**
   * Delete user
   * @param id User ID
   * @returns Service response
   */
  async deleteUser(id: string): Promise<ServiceResponse<void>> {
    const deleted = await this.repository.delete(id);
    
    if (!deleted) {
      throw new NotFoundError('User not found');
    }

    return {
      success: true,
      message: 'User deleted successfully',
    };
  }

  /**
   * Login user
   * @param email User email
   * @param password User password
   * @returns Service response with user and JWT token
   */
  async login(
    email: string,
    password: string
  ): Promise<ServiceResponse<{ user: IUser; token: string }>> {
    // Find user by email
    const user = await this.repository.findByEmail(email);
    
    if (!user) {
      throw new ValidationError('Invalid email or password');
    }

    // Check if user is active
    if (!user.isActive) {
      throw new ValidationError('Account is deactivated');
    }

    // Compare password
    const isPasswordValid = await comparePassword(password, user.password);
    
    if (!isPasswordValid) {
      throw new ValidationError('Invalid email or password');
    }

    // Update last login
    await this.repository.update(user._id.toString(), {
      lastLogin: new Date(),
    });

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user._id.toString(),
        email: user.email,
        role: user.role,
      },
      jwtSecret,
      { expiresIn: jwtExpire } as jwt.SignOptions
    );

    // Remove password from user object
    const userWithoutPassword = user.toObject();
    delete (userWithoutPassword as any).password;

    return {
      success: true,
      data: {
        user: userWithoutPassword as IUser,
        token,
      },
      message: 'Login successful',
    };
  }
}

// Export singleton instance
export const userService = new UserService();

