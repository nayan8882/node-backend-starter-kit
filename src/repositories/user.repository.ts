import { IUser, User } from '../models/user.model';
import { QueryOptions } from '../types/common.types';

/**
 * User repository interface
 * Defines data access layer methods for User entity
 * Follows Repository pattern for separation of concerns
 */
export interface IUserRepository {
  create(userData: Partial<IUser>): Promise<IUser>;
  findById(id: string): Promise<IUser | null>;
  findByEmail(email: string): Promise<IUser | null>;
  findAll(options?: QueryOptions): Promise<{ users: IUser[]; total: number }>;
  update(id: string, updateData: Partial<IUser>): Promise<IUser | null>;
  delete(id: string): Promise<boolean>;
  exists(email: string): Promise<boolean>;
}

/**
 * User repository implementation
 * Handles all database operations for User entity
 * Provides abstraction layer between service and database
 */
export class UserRepository implements IUserRepository {
  /**
   * Create a new user
   * @param userData User data to create
   * @returns Promise<IUser> Created user
   */
  async create(userData: Partial<IUser>): Promise<IUser> {
    const user = new User(userData);
    return user.save();
  }

  /**
   * Find user by ID
   * @param id User ID
   * @returns Promise<IUser | null> User or null if not found
   */
  async findById(id: string): Promise<IUser | null> {
    return User.findById(id).select('+password').exec();
  }

  /**
   * Find user by email
   * @param email User email
   * @returns Promise<IUser | null> User or null if not found
   */
  async findByEmail(email: string): Promise<IUser | null> {
    return User.findOne({ email: email.toLowerCase() })
      .select('+password')
      .exec();
  }

  /**
   * Find all users with pagination
   * @param options Query options (pagination, sorting, etc.)
   * @returns Promise with users array and total count
   */
  async findAll(options: QueryOptions = {}): Promise<{
    users: IUser[];
    total: number;
  }> {
    const {
      page = 1,
      limit = 10,
      sort = { createdAt: -1 },
      select,
      populate,
    } = options;

    const skip = (page - 1) * limit;

    // Build query
    const query = User.find();

    // Apply pagination
    query.skip(skip).limit(limit);

    // Apply sorting
    query.sort(sort);

    // Apply field selection
    if (select) {
      query.select(select);
    }

    // Apply population
    if (populate) {
      if (Array.isArray(populate)) {
        populate.forEach((field) => query.populate(field));
      } else {
        query.populate(populate);
      }
    }

    // Execute query and count in parallel
    const [users, total] = await Promise.all([
      query.exec(),
      User.countDocuments(),
    ]);

    return { users, total };
  }

  /**
   * Update user by ID
   * @param id User ID
   * @param updateData Data to update
   * @returns Promise<IUser | null> Updated user or null if not found
   */
  async update(id: string, updateData: Partial<IUser>): Promise<IUser | null> {
    return User.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).exec();
  }

  /**
   * Delete user by ID
   * @param id User ID
   * @returns Promise<boolean> True if deleted, false if not found
   */
  async delete(id: string): Promise<boolean> {
    const result = await User.findByIdAndDelete(id).exec();
    return !!result;
  }

  /**
   * Check if user exists by email
   * @param email User email
   * @returns Promise<boolean> True if exists
   */
  async exists(email: string): Promise<boolean> {
    const count = await User.countDocuments({
      email: email.toLowerCase(),
    }).exec();
    return count > 0;
  }
}

// Export singleton instance
export const userRepository = new UserRepository();

