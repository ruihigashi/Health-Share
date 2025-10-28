import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import * as admin from 'firebase-admin';

@Injectable()
export class UserService {
  async registerUser(data: any) {
    const { email, password, name, height, weight, birthday, gender } = data;
    // パスワードをハッシュ化
    const hashedPassword = await bcrypt.hash(password, 10);
    // Firestoreに保存
    const userRef = admin.firestore().collection('users').doc();
    await userRef.set({
      email,
      password: hashedPassword,
      name,
      height,
      weight,
      birthday,
      gender,
      createdAt: new Date(),
    });
    return { message: 'ユーザー登録完了' };
  }
}
