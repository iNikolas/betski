import jwt from "jsonwebtoken";

class JwtService {
  sign(payload: object, secret: string, options?: jwt.SignOptions) {
    try {
      return jwt.sign(payload, secret, options);
    } catch (error) {
      throw new Error(`JWT sign error`);
    }
  }

  verify(token: string, secret: string, options?: jwt.VerifyOptions) {
    try {
      return jwt.verify(token, secret.replace(/\\n/g, "\n"), options);
    } catch (error) {
      console.error(error);
      throw new Error("Token verification failed");
    }
  }
}

export default new JwtService();
