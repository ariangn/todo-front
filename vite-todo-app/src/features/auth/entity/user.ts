export interface UserData {
  id: string;
  email: string;
}

export class UserEntity {
  public readonly id: string;
  public readonly email: string;

  constructor(data: UserData) {
    this.id = data.id;
    this.email = data.email;
  }

  toJSON(): UserData {
    return {
      id: this.id,
      email: this.email
    };
  }

  static fromJSON(data: UserData): UserEntity {
    return new UserEntity(data);
  }
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  email?: string; // email optional for backward compatibility
}
