import 'dart:convert';
import '../config/api_service.dart';

class AuthService {
  // SEND OTP
  static Future<bool> sendOtp(String mobile) async {
    final response = await ApiService.post(
      '/otp/send-otp',
      {
        'mobile': mobile, // ✅ MUST be 'mobile'
      },
    );

    return response.statusCode == 200;
  }

  // VERIFY OTP
  static Future<String?> verifyOtp(String mobile, String otp) async {
    final response = await ApiService.post(
      '/otp/verify-otp',
      {
        'mobile': mobile, // ✅ MUST be 'mobile'
        'otp': otp,
      },
    );

    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      return data['token'];
    }
    return null;
  }
}
