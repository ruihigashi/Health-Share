import { Injectable } from '@nestjs/common';
import '../firebase/firebase';
import * as admin from 'firebase-admin';

@Injectable()
export class AuthService {
  async verifyIdToken(idToken: string) {
    try {
      const decodedToken = await admin.auth().verifyIdToken(idToken);
      return decodedToken;
    } catch (error) {
      throw new Error('Invalid token');
    }
  }
}
