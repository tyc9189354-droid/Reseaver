import { UserAccount, UserAccountsMap } from '../types';
import { StorageService } from './storageService';
import { hashUserPassword } from '../utils/helpers';

export const AuthService = {
  getStoredUsers(): UserAccountsMap {
    return StorageService.getUserAccounts();
  },

  saveStoredUsers(users: UserAccountsMap): void {
    StorageService.saveUserAccounts(users);
  },

  getCurrentUser(): { email: string; user?: UserAccount } | null {
    const email = StorageService.getGmail();
    if (!email) return null;
    const users = this.getStoredUsers();
    return {
      email,
      user: users[email],
    };
  },

  async login(account: string, password: string): Promise<{ success: boolean; message: string; needRegister?: boolean }> {
    const clean = account.trim().toLowerCase();
    if (!clean) return { success: false, message: '請輸入帳號或電子信箱！' };
    if (!password) return { success: false, message: '請輸入密碼！' };

    const users = this.getStoredUsers();
    const user = users[clean];

    if (!user) {
      return { success: false, message: '未找到該帳號，請切換至註冊！', needRegister: true };
    }

    const passHash = await hashUserPassword(password);
    if (user.passwordHash !== passHash) {
      return { success: false, message: '❌ 密碼錯誤，請重新確認！' };
    }

    user.lastLoginAt = new Date().toISOString();
    this.saveStoredUsers(users);
    StorageService.setGmail(clean);

    return { success: true, message: `歡迎回來，${clean}！` };
  },

  async register(
    account: string,
    password: string,
    confirmPassword: string
  ): Promise<{ success: boolean; message: string; needLogin?: boolean }> {
    const clean = account.trim().toLowerCase();
    if (!clean) return { success: false, message: '請輸入帳號或電子信箱！' };
    if (password.length < 6) return { success: false, message: '密碼長度至少需 6 個字元！' };
    if (password !== confirmPassword) return { success: false, message: '兩次密碼輸入不一致，請重新檢查！' };

    const users = this.getStoredUsers();
    if (users[clean]) {
      return { success: false, message: '該帳號已經註冊過，請切換至登入！', needLogin: true };
    }

    const passHash = await hashUserPassword(password);
    users[clean] = {
      passwordHash: passHash,
      provider: 'local',
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    };
    this.saveStoredUsers(users);
    StorageService.setGmail(clean);

    return { success: true, message: `註冊成功！已自動登入：${clean}` };
  },

  applyGoogleLoginSuccess(email: string, name?: string, picture?: string): void {
    const clean = email.trim().toLowerCase();
    const users = this.getStoredUsers();

    if (!users[clean]) {
      users[clean] = {
        provider: 'google',
        name: name || '',
        email: clean,
        picture: picture || '',
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
      };
    } else {
      users[clean].provider = 'google';
      if (name) users[clean].name = name;
      if (picture) users[clean].picture = picture;
      users[clean].lastLoginAt = new Date().toISOString();
    }

    this.saveStoredUsers(users);
    StorageService.setGmail(clean);
  },

  logout(): void {
    StorageService.setGmail('');
  },

  decodeJwtResponse(token: string): any {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch {
      return null;
    }
  },
};
