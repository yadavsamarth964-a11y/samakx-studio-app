import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Linking,
  Platform,
} from 'react-native';

const COLORS = {
  bg: '#08070D',
  card: '#120F1C',
  cardAlt: '#17122A',
  border: '#2A2144',
  purple: '#AD80FF',
  white: '#FFFFFF',
  text: '#B9B3C9',
  muted: '#7D7694',
};

const INSTAGRAM_URL = 'https://www.instagram.com/samakx.studio/';

const SERVICES = [
  { id: '01', title: 'Website Development', desc: 'Modern websites for businesses.' },
  { id: '02', title: 'Branding & Identity', desc: 'Creative identity for your brand.' },
  { id: '03', title: 'QR Menu Websites', desc: 'Digital menus for restaurants.' },
  { id: '04', title: 'Business Solutions', desc: 'Enquiry systems and dashboards.' },
];

const PROJECTS = [
  {
    id: '01',
    name: 'ML SALON',
    category: 'Salon Website',
    url: 'https://mlsalaon.netlify.app/',
    description: 'A premium salon website concept.',
  },
  {
    id: '02',
    name: 'VASU RESORT',
    category: 'Resort Website',
    url: 'https://vasuresort.godaddysites.com/',
    description: 'A resort website showcasing hospitality and facilities.',
  },
  {
    id: '03',
    name: 'BODY TEMPLE',
    category: 'Gym Website',
    url: 'https://body-temple-gym-bilaspur.netlify.app/',
    description: 'A modern gym website concept.',
  },
  {
    id: '04',
    name: 'BURN IT UP',
    category: 'Fitness Website',
    url: 'https://burnitupgym.netlify.app/',
    description: 'A fitness website for gym businesses.',
  },
  {
    id: '05',
    name: 'DHABA BITES',
    category: 'Restaurant Website',
    url: 'https://dhaba-bites.preview.emergentagent.com/',
    description: 'A restaurant website concept.',
  },
  {
    id: '06',
    name: 'POWER GAINS',
    category: 'Fitness Website',
    url: 'https://power-gains-6.preview.emergentagent.com/',
    description: 'A gym and fitness website concept.',
  },
  {
    id: '07',
    name: 'BILASPUR CUTS',
    category: 'Salon Website',
    url: 'https://bilaspur-cuts.preview.emergentagent.com/',
    description: 'A modern salon website concept.',
  },
];

const PLANS = [
  {
    name: 'STARTER',
    price: '₹4,999',
    subtitle: 'For small businesses',
    popular: false,
    features: [
      'Up to 3 pages',
      'Mobile responsive design',
      'Home, About and Contact',
      'WhatsApp integration',
      'Google Maps and social links',
      'Basic SEO setup',
    ],
  },
  {
    name: 'PROFESSIONAL',
    price: '₹9,999',
    subtitle: 'For growing businesses',
    popular: true,
    features: [
      'Up to 7 pages',
      'Premium custom design',
      'Services and gallery',
      'WhatsApp enquiry',
      'Contact form',
      'Google Maps',
      'Basic SEO',
      'Speed optimization',
    ],
  },
  {
    name: 'PREMIUM',
    price: '₹19,999+',
    subtitle: 'For advanced businesses',
    popular: false,
    features: [
      'Custom multi-page website',
      'Premium UI/UX',
      'Advanced animations',
      'Booking and enquiry system',
      'Custom dashboard as required',
      'Third-party integrations',
      'Advanced SEO',
      'Launch support',
    ],
  },
];

const EXTRAS = [
  { name: 'Logo & Branding', price: '₹1,999+' },
  { name: 'QR Menu Website', price: '₹3,999+' },
  { name: 'Website Maintenance', price: '₹999/month' },
  { name: 'Admin Dashboard', price: '₹4,999+' },
  { name: 'Custom Booking System', price: '₹4,999+' },
];

const openLink = (url) => {
  Linking.openURL(url).catch(() => {});
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  if (selectedProject) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.detailContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.brandSmall}>SAMAKX STUDIO</Text>
          <Text style={styles.eyebrow}>PROJECT {selectedProject.id}</Text>
          <Text style={styles.detailTitle}>{selectedProject.name}</Text>

          <View style={styles.categoryPill}>
            <Text style={styles.categoryPillText}>{selectedProject.category}</Text>
          </View>

          <View style={styles.detailCard}>
            <Text style={styles.detailLabel}>ABOUT THE PROJECT</Text>
            <Text style={styles.detailDesc}>{selectedProject.description}</Text>
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.85}
            onPress={() => openLink(selectedProject.url)}
          >
            <Text style={styles.primaryButtonText}>VISIT DEMO WEBSITE</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.outlineButton}
            activeOpacity={0.85}
            onPress={() => setSelectedProject(null)}
          >
            <Text style={styles.outlineButtonText}>BACK TO PORTFOLIO</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.brand}>SAMAKX STUDIO</Text>
          <Text style={styles.tagline}>DIGITAL EXPERIENCES THAT MATTER</Text>
        </View>

        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>WELCOME TO SAMAKX STUDIO</Text>
          <Text style={styles.heroTitle}>WE BUILD</Text>
          <Text style={styles.heroTitle}>DIGITAL</Text>
          <Text style={[styles.heroTitle, { color: COLORS.purple }]}>EXPERIENCES.</Text>
          <Text style={styles.heroDesc}>
            We help businesses build a powerful online presence with modern websites and creative
            digital solutions.
          </Text>
          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.85}
            onPress={() => openLink(INSTAGRAM_URL)}
          >
            <Text style={styles.primaryButtonText}>LET'S WORK TOGETHER</Text>
          </TouchableOpacity>
        </View>

        {/* Services */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SERVICES</Text>
          {SERVICES.map((s) => (
            <View key={s.id} style={styles.serviceCard}>
              <Text style={styles.serviceNum}>{s.id}</Text>
              <View style={styles.flex1}>
                <Text style={styles.serviceTitle}>{s.title}</Text>
                <Text style={styles.serviceDesc}>{s.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Selected Projects */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SELECTED PROJECTS</Text>
          {PROJECTS.map((p) => (
            <TouchableOpacity
              key={p.id}
              style={styles.projectCard}
              activeOpacity={0.85}
              onPress={() => setSelectedProject(p)}
            >
              <Text style={styles.projectNum}>{p.id}</Text>
              <View style={styles.flex1}>
                <Text style={styles.projectName}>{p.name}</Text>
                <Text style={styles.projectCategory}>{p.category}</Text>
              </View>
              <View style={styles.arrowCircle}>
                <Text style={styles.arrowText}>↗</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Pricing */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>PRICING</Text>
          {PLANS.map((plan) => (
            <View
              key={plan.name}
              style={[styles.planCard, plan.popular && styles.planCardPopular]}
            >
              {plan.popular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularBadgeText}>MOST POPULAR</Text>
                </View>
              )}
              <Text style={styles.planName}>{plan.name}</Text>
              <Text style={styles.planPrice}>{plan.price}</Text>
              <Text style={styles.planSubtitle}>{plan.subtitle}</Text>
              <View style={styles.divider} />
              {plan.features.map((f) => (
                <View key={f} style={styles.featureRow}>
                  <Text style={styles.featureDot}>•</Text>
                  <Text style={styles.featureText}>{f}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        {/* Extra Services */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>EXTRA SERVICES</Text>
          <View style={styles.extrasCard}>
            {EXTRAS.map((e, i) => (
              <View
                key={e.name}
                style={[styles.extraRow, i === EXTRAS.length - 1 && styles.extraRowLast]}
              >
                <Text style={styles.extraName}>{e.name}</Text>
                <Text style={styles.extraPrice}>{e.price}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.pricingNote}>
            Final pricing depends on project requirements. Domain, hosting and paid third-party
            services are charged separately.
          </Text>
        </View>

        {/* Contact */}
        <View style={styles.contactCard}>
          <Text style={styles.eyebrow}>HAVE A PROJECT IN MIND?</Text>
          <Text style={styles.contactTitle}>LET'S BUILD SOMETHING GREAT.</Text>
          <Text style={styles.contactDesc}>Take your business online with SAMAKX STUDIO.</Text>
          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.85}
            onPress={() => openLink(INSTAGRAM_URL)}
          >
            <Text style={styles.primaryButtonText}>CONTACT SAMAKX STUDIO</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerBrand}>SAMAKX STUDIO</Text>
          <Text style={styles.footerTag}>DESIGN. DEVELOP. ELEVATE.</Text>
          <Text style={styles.footerCopy}>© 2026 SAMAKX STUDIO. ALL RIGHTS RESERVED.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  scroll: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingHorizontal: 20, paddingBottom: 40 },
  detailContent: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 40 },
  flex1: { flex: 1 },

  header: {
    paddingTop: 20,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  brand: { color: COLORS.white, fontSize: 22, fontWeight: '900', letterSpacing: 3 },
  tagline: {
    color: COLORS.purple,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 6,
  },
  brandSmall: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 3,
    marginBottom: 28,
  },

  hero: { paddingTop: 36, paddingBottom: 36 },
  eyebrow: {
    color: COLORS.purple,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2.5,
    marginBottom: 14,
  },
  heroTitle: {
    color: COLORS.white,
    fontSize: 44,
    fontWeight: '900',
    lineHeight: 50,
    letterSpacing: 0.5,
  },
  heroDesc: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 24,
    marginTop: 18,
    marginBottom: 26,
  },

  primaryButton: {
    backgroundColor: COLORS.purple,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: COLORS.bg,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  outlineButton: {
    borderWidth: 1.5,
    borderColor: COLORS.purple,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 14,
  },
  outlineButtonText: {
    color: COLORS.purple,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  section: { marginTop: 16, marginBottom: 20 },
  sectionLabel: {
    color: COLORS.purple,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 16,
  },

  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    padding: 18,
    marginBottom: 12,
  },
  serviceNum: {
    color: COLORS.purple,
    fontSize: 22,
    fontWeight: '900',
    width: 48,
  },
  serviceTitle: { color: COLORS.white, fontSize: 16, fontWeight: '800' },
  serviceDesc: { color: COLORS.text, fontSize: 13, marginTop: 4 },

  projectCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 22,
    padding: 18,
    marginBottom: 12,
  },
  projectNum: {
    color: COLORS.purple,
    fontSize: 20,
    fontWeight: '900',
    width: 46,
  },
  projectName: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 1,
  },
  projectCategory: { color: COLORS.text, fontSize: 13, marginTop: 4 },
  arrowCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.purple,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  arrowText: { color: COLORS.bg, fontSize: 18, fontWeight: '900' },

  planCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 24,
    padding: 22,
    marginBottom: 16,
  },
  planCardPopular: { borderColor: COLORS.purple, borderWidth: 2 },
  popularBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.purple,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginBottom: 14,
  },
  popularBadgeText: {
    color: COLORS.bg,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  planName: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 2.5,
  },
  planPrice: {
    color: COLORS.purple,
    fontSize: 34,
    fontWeight: '900',
    marginTop: 8,
  },
  planSubtitle: { color: COLORS.text, fontSize: 13, marginTop: 4 },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 16 },
  featureRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 9 },
  featureDot: { color: COLORS.purple, fontSize: 16, width: 18, lineHeight: 20 },
  featureText: { flex: 1, color: COLORS.white, fontSize: 14, lineHeight: 20 },

  extrasCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 22,
    paddingHorizontal: 18,
  },
  extraRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  extraRowLast: { borderBottomWidth: 0 },
  extraName: { flex: 1, color: COLORS.white, fontSize: 14, fontWeight: '700' },
  extraPrice: { color: COLORS.purple, fontSize: 14, fontWeight: '900', marginLeft: 10 },
  pricingNote: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 14,
  },

  contactCard: {
    backgroundColor: COLORS.cardAlt,
    borderWidth: 1,
    borderColor: COLORS.purple,
    borderRadius: 26,
    padding: 24,
    marginTop: 10,
  },
  contactTitle: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 34,
  },
  contactDesc: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 22,
  },

  footer: {
    alignItems: 'center',
    marginTop: 36,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  footerBrand: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 3,
  },
  footerTag: {
    color: COLORS.purple,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 8,
  },
  footerCopy: {
    color: COLORS.muted,
    fontSize: 10,
    letterSpacing: 1,
    marginTop: 14,
    textAlign: 'center',
  },

  detailTitle: {
    color: COLORS.white,
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: 1,
  },
  categoryPill: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: COLORS.purple,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginTop: 14,
    marginBottom: 24,
  },
  categoryPillText: { color: COLORS.purple, fontSize: 12, fontWeight: '800' },
  detailCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 22,
    padding: 22,
    marginBottom: 24,
  },
  detailLabel: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 10,
  },
  detailDesc: { color: COLORS.white, fontSize: 16, lineHeight: 25 },
});