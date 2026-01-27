// lib/screens/role_selection_screen.dart
import 'package:flutter/material.dart';
import 'package:cached_network_image/cached_network_image.dart';
import '../models/user_role.dart';
import 'otp_login_screen.dart';

class RoleSelectionScreen extends StatefulWidget {
  const RoleSelectionScreen({super.key});

  @override
  State<RoleSelectionScreen> createState() => _RoleSelectionScreenState();
}

class _RoleSelectionScreenState extends State<RoleSelectionScreen>
    with TickerProviderStateMixin {
  late final AnimationController _header;
  late final AnimationController _customer;
  late final AnimationController _owner;
  late final AnimationController _footer;

  @override
  void initState() {
    super.initState();

    _header = AnimationController(vsync: this, duration: const Duration(milliseconds: 500))..forward();
    _customer = AnimationController(vsync: this, duration: const Duration(milliseconds: 500));
    _owner = AnimationController(vsync: this, duration: const Duration(milliseconds: 500));
    _footer = AnimationController(vsync: this, duration: const Duration(milliseconds: 500));

    Future.delayed(const Duration(milliseconds: 200), _customer.forward);
    Future.delayed(const Duration(milliseconds: 400), _owner.forward);
    Future.delayed(const Duration(milliseconds: 600), _footer.forward);
  }

  void _goToLogin(UserRole role) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => OTPLoginScreen(role: role),
      ),
    );
  }

  @override
  void dispose() {
    _header.dispose();
    _customer.dispose();
    _owner.dispose();
    _footer.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
          child: Column(
            children: [
              const SizedBox(height: 24),

              FadeTransition(
                opacity: _header,
                child: Column(
                  children: const [
                    Text(
                      "Welcome to Rentigo",
                      style: TextStyle(
                        fontSize: 30,
                        fontWeight: FontWeight.w800,
                        color: Color(0xFF111827),
                      ),
                    ),
                    SizedBox(height: 6),
                    Text(
                      "What do you want to do?",
                      style: TextStyle(color: Color(0xFF4B5563)),
                    ),
                  ],
                ),
              ),

              const SizedBox(height: 32),

              Expanded(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    FadeTransition(
                      opacity: _customer,
                      child: _RoleCard(
                        title: "Rent a Vehicle",
                        subtitle: "Find and rent bikes or cars nearby",
                        icon: Icons.person_rounded,
                        iconBg: const Color(0xFF0891B2),
                        gradient: const LinearGradient(
                          colors: [Color(0xFFF9FAFB), Color(0xFFF3F4F6)],
                        ),
                        borderColor: const Color(0xFFE5E7EB),
                        onTap: () => _goToLogin(UserRole.customer),
                      ),
                    ),

                    const SizedBox(height: 24),

                    FadeTransition(
                      opacity: _owner,
                      child: _RoleCard(
                        title: "Rent Out My Vehicle",
                        subtitle: "Earn money by renting your vehicles",
                        icon: Icons.business_rounded,
                        iconBg: const Color(0xFF10B981),
                        gradient: LinearGradient(
                          colors: [
                            const Color(0xFF0891B2).withOpacity(0.05),
                            const Color(0xFF0891B2).withOpacity(0.10),
                          ],
                        ),
                        borderColor: const Color(0xFF0891B2).withOpacity(0.2),
                        onTap: () => _goToLogin(UserRole.owner),
                      ),
                    ),
                  ],
                ),
              ),

              FadeTransition(
                opacity: _footer,
                child: const Text(
                  "Select an option to continue",
                  style: TextStyle(fontSize: 13, color: Color(0xFF6B7280)),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _RoleCard extends StatelessWidget {
  final String title;
  final String subtitle;
  final IconData icon;
  final Color iconBg;
  final Gradient gradient;
  final Color borderColor;
  final VoidCallback onTap;

  const _RoleCard({
    required this.title,
    required this.subtitle,
    required this.icon,
    required this.iconBg,
    required this.gradient,
    required this.borderColor,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(24),
        decoration: BoxDecoration(
          gradient: gradient,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: borderColor),
          boxShadow: const [
            BoxShadow(
              blurRadius: 18,
              offset: Offset(0, 10),
              color: Color(0x22000000),
            ),
          ],
        ),
        child: Column(
          children: [
            Row(
              children: [
                Container(
                  width: 56,
                  height: 56,
                  decoration: BoxDecoration(
                    color: iconBg,
                    shape: BoxShape.circle,
                  ),
                  child: Icon(icon, color: Colors.white),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(title,
                          style: const TextStyle(
                              fontSize: 20, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 4),
                      Text(subtitle,
                          style: const TextStyle(color: Color(0xFF4B5563))),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            Row(
              children: const [
                Expanded(child: _PreviewImage()),
                SizedBox(width: 10),
                Expanded(child: _PreviewImage()),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _PreviewImage extends StatelessWidget {
  const _PreviewImage();

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(10),
      child: CachedNetworkImage(
        height: 96,
        fit: BoxFit.cover,
        imageUrl:
            "https://images.unsplash.com/photo-1653822063797-299787751f42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      ),
    );
  }
}
