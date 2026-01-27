import 'package:flutter/material.dart';
import '../services/auth_service.dart';
import '../models/user_role.dart';

class OTPLoginScreen extends StatefulWidget {
  final UserRole role;

  const OTPLoginScreen({
    super.key,
    required this.role,
  });

  @override
  State<OTPLoginScreen> createState() => _OTPLoginScreenState();
}

class _OTPLoginScreenState extends State<OTPLoginScreen> {
  final TextEditingController phoneController = TextEditingController();
  final List<TextEditingController> otpControllers =
      List.generate(6, (_) => TextEditingController());

  bool otpSent = false;
  bool loading = false;

  // ================= SEND OTP =================
  Future<void> sendOtp() async {
    final phone = phoneController.text.trim();

    if (phone.length != 10) {
      _showError("Enter valid 10-digit mobile number");
      return;
    }

    setState(() => loading = true);

    final success = await AuthService.sendOtp(phone);

    if (!mounted) return;

    setState(() {
      loading = false;
      otpSent = success; // ✅ THIS switches UI
    });

    if (!success) {
      _showError("Failed to send OTP");
    }
  }

  // ================= VERIFY OTP =================
  Future<void> verifyOtp() async {
    final otp = otpControllers.map((e) => e.text).join();

    if (otp.length != 6) {
      _showError("Enter 6-digit OTP");
      return;
    }

    setState(() => loading = true);

    final token = await AuthService.verifyOtp(
      phoneController.text.trim(),
      otp,
    );

    if (!mounted) return;

    setState(() => loading = false);

    if (token == null) {
      _showError("Invalid or expired OTP");
      return;
    }

    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text("OTP Verified Successfully")),
    );

    debugPrint("JWT TOKEN: $token");
    debugPrint("ROLE: ${widget.role}");
  }

  void _showError(String msg) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(msg)));
  }

  @override
  void dispose() {
    phoneController.dispose();
    for (final c in otpControllers) {
      c.dispose();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: Colors.black),
          onPressed: () => Navigator.pop(context),
        ),
      ),
      body: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // ICON
            Container(
              width: 64,
              height: 64,
              decoration: BoxDecoration(
                color: const Color(0xFF0891B2).withOpacity(0.1),
                borderRadius: BorderRadius.circular(16),
              ),
              child: const Icon(
                Icons.shield_rounded,
                size: 32,
                color: Color(0xFF0891B2),
              ),
            ),

            const SizedBox(height: 24),

            Text(
              otpSent ? "Verify OTP" : "Login",
              style: const TextStyle(
                fontSize: 28,
                fontWeight: FontWeight.w800,
              ),
            ),

            const SizedBox(height: 8),

            Text(
              otpSent
                  ? "Enter the 6-digit code sent to +91 ${phoneController.text}"
                  : "Enter your mobile number to continue",
              style: const TextStyle(color: Colors.grey),
            ),

            const SizedBox(height: 32),

            otpSent ? _otpUI() : _phoneUI(),

            const Spacer(),

            const Center(
              child: Text(
                "By continuing, you agree to Rentigo's Terms & Privacy Policy",
                textAlign: TextAlign.center,
                style: TextStyle(fontSize: 12, color: Colors.grey),
              ),
            ),
          ],
        ),
      ),
    );
  }

  // ================= PHONE UI =================
  Widget _phoneUI() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text("Mobile Number"),
        const SizedBox(height: 8),
        Row(
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 14),
              decoration: BoxDecoration(
                border: Border.all(color: Colors.grey.shade300),
                borderRadius: BorderRadius.circular(10),
              ),
              child: const Text("+91"),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: TextField(
                controller: phoneController,
                keyboardType: TextInputType.number,
                maxLength: 10,
                decoration: const InputDecoration(
                  counterText: "",
                  hintText: "10-digit mobile number",
                  border: OutlineInputBorder(),
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 24),
        SizedBox(
          width: double.infinity,
          height: 52,
          child: ElevatedButton(
            onPressed: loading ? null : sendOtp,
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF0891B2),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
              ),
            ),
            child: loading
                ? const CircularProgressIndicator(color: Colors.white)
                : const Text("Send OTP"),
          ),
        ),
      ],
    );
  }

  // ================= OTP UI =================
  Widget _otpUI() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text("Enter OTP"),
        const SizedBox(height: 12),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: List.generate(6, (i) {
            return SizedBox(
              width: 44,
              child: TextField(
                controller: otpControllers[i],
                maxLength: 1,
                textAlign: TextAlign.center,
                keyboardType: TextInputType.number,
                decoration: const InputDecoration(
                  counterText: "",
                  border: OutlineInputBorder(),
                ),
                onChanged: (v) {
                  if (v.isNotEmpty && i < 5) {
                    FocusScope.of(context).nextFocus();
                  }
                },
              ),
            );
          }),
        ),
        const SizedBox(height: 16),
        TextButton(
          onPressed: loading ? null : sendOtp,
          child: const Text("Didn't receive OTP? Resend"),
        ),
        const SizedBox(height: 16),
        SizedBox(
          width: double.infinity,
          height: 52,
          child: ElevatedButton(
            onPressed: loading ? null : verifyOtp,
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF0891B2),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
              ),
            ),
            child: loading
                ? const CircularProgressIndicator(color: Colors.white)
                : const Text("Verify & Continue"),
          ),
        ),
        TextButton(
          onPressed: () => setState(() => otpSent = false),
          child: const Text("Change phone number"),
        ),
      ],
    );
  }
}
