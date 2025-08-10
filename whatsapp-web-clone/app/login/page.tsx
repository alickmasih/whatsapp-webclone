'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Phone, Globe, Mail, ArrowLeft } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { ErrorMessage } from '@/components/error-message'
import { ErrorBoundary } from '@/components/error-boundary'
import Link from 'next/link'

const countries = [
  { code: '+1', name: 'US', flag: '🇺🇸' },
  { code: '+44', name: 'GB', flag: '🇬🇧' },
  { code: '+91', name: 'IN', flag: '🇮🇳' },
  { code: '+86', name: 'CN', flag: '🇨🇳' },
  { code: '+81', name: 'JP', flag: '🇯🇵' },
  { code: '+49', name: 'DE', flag: '🇩🇪' },
  { code: '+33', name: 'FR', flag: '🇫🇷' },
  { code: '+39', name: 'IT', flag: '🇮🇹' },
  { code: '+34', name: 'ES', flag: '🇪🇸' },
  { code: '+7', name: 'RU', flag: '🇷🇺' },
  { code: '+55', name: 'BR', flag: '🇧🇷' },
  { code: '+61', name: 'AU', flag: '🇦🇺' },
  { code: '+971', name: 'AE', flag: '🇦🇪' },
  { code: '+966', name: 'SA', flag: '🇸🇦' },
  { code: '+92', name: 'PK', flag: '🇵🇰' },
  { code: '+880', name: 'BD', flag: '🇧🇩' },
  { code: '+977', name: 'NP', flag: '🇳🇵' },
  { code: '+94', name: 'LK', flag: '🇱🇰' },
  { code: '+95', name: 'MM', flag: '🇲🇲' },
  { code: '+66', name: 'TH', flag: '🇹🇭' },
  { code: '+84', name: 'VN', flag: '🇻🇳' },
  { code: '+60', name: 'MY', flag: '🇲🇾' },
  { code: '+65', name: 'SG', flag: '🇸🇬' },
  { code: '+62', name: 'ID', flag: '🇮🇩' },
  { code: '+63', name: 'PH', flag: '🇵🇭' },
  { code: '+852', name: 'HK', flag: '🇭🇰' },
  { code: '+886', name: 'TW', flag: '🇹🇼' },
  { code: '+82', name: 'KR', flag: '🇰🇷' },
  { code: '+31', name: 'NL', flag: '🇳🇱' },
  { code: '+32', name: 'BE', flag: '🇧🇪' },
  { code: '+46', name: 'SE', flag: '🇸🇪' },
  { code: '+47', name: 'NO', flag: '🇳🇴' },
  { code: '+45', name: 'DK', flag: '🇩🇰' },
  { code: '+358', name: 'FI', flag: '🇫🇮' },
  { code: '+48', name: 'PL', flag: '🇵🇱' },
  { code: '+420', name: 'CZ', flag: '🇨🇿' },
  { code: '+36', name: 'HU', flag: '🇭🇺' },
  { code: '+43', name: 'AT', flag: '🇦🇹' },
  { code: '+41', name: 'CH', flag: '🇨🇭' },
  { code: '+351', name: 'PT', flag: '🇵🇹' },
  { code: '+30', name: 'GR', flag: '🇬🇷' },
  { code: '+90', name: 'TR', flag: '🇹🇷' },
  { code: '+972', name: 'IL', flag: '🇮🇱' },
  { code: '+20', name: 'EG', flag: '🇪🇬' },
  { code: '+27', name: 'ZA', flag: '🇿🇦' },
  { code: '+234', name: 'NG', flag: '🇳🇬' },
  { code: '+254', name: 'KE', flag: '🇰🇪' },
  { code: '+256', name: 'UG', flag: '🇺🇬' },
  { code: '+233', name: 'GH', flag: '🇬🇭' },
  { code: '+225', name: 'CI', flag: '🇨🇮' },
  { code: '+212', name: 'MA', flag: '🇲🇦' },
  { code: '+216', name: 'TN', flag: '🇹🇳' },
  { code: '+213', name: 'DZ', flag: '🇩🇿' },
  { code: '+218', name: 'LY', flag: '🇱🇾' },
  { code: '+249', name: 'SD', flag: '🇸🇩' },
  { code: '+251', name: 'ET', flag: '🇪🇹' },
  { code: '+255', name: 'TZ', flag: '🇹🇿' },
  { code: '+260', name: 'ZM', flag: '🇿🇲' },
  { code: '+263', name: 'ZW', flag: '🇿🇼' },
  { code: '+267', name: 'BW', flag: '🇧🇼' },
  { code: '+268', name: 'SZ', flag: '🇸🇿' },
  { code: '+269', name: 'KM', flag: '🇰🇲' },
  { code: '+290', name: 'SH', flag: '🇸🇭' },
  { code: '+291', name: 'ER', flag: '🇪🇷' },
  { code: '+297', name: 'AW', flag: '🇦🇼' },
  { code: '+298', name: 'FO', flag: '🇫🇴' },
  { code: '+299', name: 'GL', flag: '🇬🇱' },
  { code: '+350', name: 'GI', flag: '🇬🇮' },
  { code: '+352', name: 'LU', flag: '🇱🇺' },
  { code: '+353', name: 'IE', flag: '🇮🇪' },
  { code: '+354', name: 'IS', flag: '🇮🇸' },
  { code: '+355', name: 'AL', flag: '🇦🇱' },
  { code: '+356', name: 'MT', flag: '🇲🇹' },
  { code: '+357', name: 'CY', flag: '🇨🇾' },
  { code: '+359', name: 'BG', flag: '🇧🇬' },
  { code: '+370', name: 'LT', flag: '🇱🇹' },
  { code: '+371', name: 'LV', flag: '🇱🇻' },
  { code: '+372', name: 'EE', flag: '🇪🇪' },
  { code: '+373', name: 'MD', flag: '🇲🇩' },
  { code: '+374', name: 'AM', flag: '🇦🇲' },
  { code: '+375', name: 'BY', flag: '🇧🇾' },
  { code: '+376', name: 'AD', flag: '🇦🇩' },
  { code: '+377', name: 'MC', flag: '🇲🇨' },
  { code: '+378', name: 'SM', flag: '🇸🇲' },
  { code: '+379', name: 'VA', flag: '🇻🇦' },
  { code: '+380', name: 'UA', flag: '🇺🇦' },
  { code: '+381', name: 'RS', flag: '🇷🇸' },
  { code: '+382', name: 'ME', flag: '🇲🇪' },
  { code: '+383', name: 'XK', flag: '🇽🇰' },
  { code: '+385', name: 'HR', flag: '🇭🇷' },
  { code: '+386', name: 'SI', flag: '🇸🇮' },
  { code: '+387', name: 'BA', flag: '🇧🇦' },
  { code: '+389', name: 'MK', flag: '🇲🇰' },
  { code: '+390', name: 'IT', flag: '🇮🇹' },
  { code: '+391', name: 'IT', flag: '🇮🇹' },
  { code: '+392', name: 'IT', flag: '🇮🇹' },
  { code: '+393', name: 'IT', flag: '🇮🇹' },
  { code: '+394', name: 'IT', flag: '🇮🇹' },
  { code: '+395', name: 'IT', flag: '🇮🇹' },
  { code: '+396', name: 'IT', flag: '🇮🇹' },
  { code: '+397', name: 'IT', flag: '🇮🇹' },
  { code: '+398', name: 'IT', flag: '🇮🇹' },
  { code: '+399', name: 'IT', flag: '🇮🇹' },
  { code: '+400', name: 'RO', flag: '🇷🇴' },
  { code: '+401', name: 'RO', flag: '🇷🇴' },
  { code: '+402', name: 'RO', flag: '🇷🇴' },
  { code: '+403', name: 'RO', flag: '🇷🇴' },
  { code: '+404', name: 'RO', flag: '🇷🇴' },
  { code: '+405', name: 'RO', flag: '🇷🇴' },
  { code: '+406', name: 'RO', flag: '🇷🇴' },
  { code: '+407', name: 'RO', flag: '🇷🇴' },
  { code: '+408', name: 'RO', flag: '🇷🇴' },
  { code: '+409', name: 'RO', flag: '🇷🇴' },
  { code: '+410', name: 'CH', flag: '🇨🇭' },
  { code: '+411', name: 'CH', flag: '🇨🇭' },
  { code: '+412', name: 'CH', flag: '🇨🇭' },
  { code: '+413', name: 'CH', flag: '🇨🇭' },
  { code: '+414', name: 'CH', flag: '🇨🇭' },
  { code: '+415', name: 'CH', flag: '🇨🇭' },
  { code: '+416', name: 'CH', flag: '🇨🇭' },
  { code: '+417', name: 'CH', flag: '🇨🇭' },
  { code: '+418', name: 'CH', flag: '🇨🇭' },
  { code: '+419', name: 'CH', flag: '🇨🇭' },
  { code: '+420', name: 'CZ', flag: '🇨🇿' },
  { code: '+421', name: 'SK', flag: '🇸🇰' },
  { code: '+422', name: 'LI', flag: '🇱🇮' },
  { code: '+423', name: 'LI', flag: '🇱🇮' },
  { code: '+424', name: 'LI', flag: '🇱🇮' },
  { code: '+425', name: 'LI', flag: '🇱🇮' },
  { code: '+426', name: 'LI', flag: '🇱🇮' },
  { code: '+427', name: 'LI', flag: '🇱🇮' },
  { code: '+428', name: 'LI', flag: '🇱🇮' },
  { code: '+429', name: 'LI', flag: '🇱🇮' },
  { code: '+430', name: 'AT', flag: '🇦🇹' },
  { code: '+431', name: 'AT', flag: '🇦🇹' },
  { code: '+432', name: 'AT', flag: '🇦🇹' },
  { code: '+433', name: 'AT', flag: '🇦🇹' },
  { code: '+434', name: 'AT', flag: '🇦🇹' },
  { code: '+435', name: 'AT', flag: '🇦🇹' },
  { code: '+436', name: 'AT', flag: '🇦🇹' },
  { code: '+437', name: 'AT', flag: '🇦🇹' },
  { code: '+438', name: 'AT', flag: '🇦🇹' },
  { code: '+439', name: 'AT', flag: '🇦🇹' },
  { code: '+440', name: 'GB', flag: '🇬🇧' },
  { code: '+441', name: 'GB', flag: '🇬🇧' },
  { code: '+442', name: 'GB', flag: '🇬🇧' },
  { code: '+443', name: 'GB', flag: '🇬🇧' },
  { code: '+444', name: 'GB', flag: '🇬🇧' },
  { code: '+445', name: 'GB', flag: '🇬🇧' },
  { code: '+446', name: 'GB', flag: '🇬🇧' },
  { code: '+447', name: 'GB', flag: '🇬🇧' },
  { code: '+448', name: 'GB', flag: '🇬🇧' },
  { code: '+449', name: 'GB', flag: '🇬🇧' },
  { code: '+450', name: 'DK', flag: '🇩🇰' },
  { code: '+451', name: 'DK', flag: '🇩🇰' },
  { code: '+452', name: 'DK', flag: '🇩🇰' },
  { code: '+453', name: 'DK', flag: '🇩🇰' },
  { code: '+454', name: 'DK', flag: '🇩🇰' },
  { code: '+455', name: 'DK', flag: '🇩🇰' },
  { code: '+456', name: 'DK', flag: '🇩🇰' },
  { code: '+457', name: 'DK', flag: '🇩🇰' },
  { code: '+458', name: 'DK', flag: '🇩🇰' },
  { code: '+459', name: 'DK', flag: '🇩🇰' },
  { code: '+460', name: 'SE', flag: '🇸🇪' },
  { code: '+461', name: 'SE', flag: '🇸🇪' },
  { code: '+462', name: 'SE', flag: '🇸🇪' },
  { code: '+463', name: 'SE', flag: '🇸🇪' },
  { code: '+464', name: 'SE', flag: '🇸🇪' },
  { code: '+465', name: 'SE', flag: '🇸🇪' },
  { code: '+466', name: 'SE', flag: '🇸🇪' },
  { code: '+467', name: 'SE', flag: '🇸🇪' },
  { code: '+468', name: 'SE', flag: '🇸🇪' },
  { code: '+469', name: 'SE', flag: '🇸🇪' },
  { code: '+470', name: 'NO', flag: '🇳🇴' },
  { code: '+471', name: 'NO', flag: '🇳🇴' },
  { code: '+472', name: 'NO', flag: '🇳🇴' },
  { code: '+473', name: 'NO', flag: '🇳🇴' },
  { code: '+474', name: 'NO', flag: '🇳🇴' },
  { code: '+475', name: 'NO', flag: '🇳🇴' },
  { code: '+476', name: 'NO', flag: '🇳🇴' },
  { code: '+477', name: 'NO', flag: '🇳🇴' },
  { code: '+478', name: 'NO', flag: '🇳🇴' },
  { code: '+479', name: 'NO', flag: '🇳🇴' },
  { code: '+480', name: 'PL', flag: '🇵🇱' },
  { code: '+481', name: 'PL', flag: '🇵🇱' },
  { code: '+482', name: 'PL', flag: '🇵🇱' },
  { code: '+483', name: 'PL', flag: '🇵🇱' },
  { code: '+484', name: 'PL', flag: '🇵🇱' },
  { code: '+485', name: 'PL', flag: '🇵🇱' },
  { code: '+486', name: 'PL', flag: '🇵🇱' },
  { code: '+487', name: 'PL', flag: '🇵🇱' },
  { code: '+488', name: 'PL', flag: '🇵🇱' },
  { code: '+489', name: 'PL', flag: '🇵🇱' },
  { code: '+490', name: 'DE', flag: '🇩🇪' },
  { code: '+491', name: 'DE', flag: '🇩🇪' },
  { code: '+492', name: 'DE', flag: '🇩🇪' },
  { code: '+493', name: 'DE', flag: '🇩🇪' },
  { code: '+494', name: 'DE', flag: '🇩🇪' },
  { code: '+495', name: 'DE', flag: '🇩🇪' },
  { code: '+496', name: 'DE', flag: '🇩🇪' },
  { code: '+497', name: 'DE', flag: '🇩🇪' },
  { code: '+498', name: 'DE', flag: '🇩🇪' },
  { code: '+499', name: 'DE', flag: '🇩🇪' },
  { code: '+500', name: 'PE', flag: '🇵🇪' },
  { code: '+501', name: 'BZ', flag: '🇧🇿' },
  { code: '+502', name: 'GT', flag: '🇬🇹' },
  { code: '+503', name: 'SV', flag: '🇸🇻' },
  { code: '+504', name: 'HN', flag: '🇭🇳' },
  { code: '+505', name: 'NI', flag: '🇳🇮' },
  { code: '+506', name: 'CR', flag: '🇨🇷' },
  { code: '+507', name: 'PA', flag: '🇵🇦' },
  { code: '+508', name: 'PM', flag: '🇵🇲' },
  { code: '+509', name: 'HT', flag: '🇭🇹' },
  { code: '+590', name: 'GP', flag: '🇬🇵' },
  { code: '+591', name: 'BO', flag: '🇧🇴' },
  { code: '+592', name: 'GY', flag: '🇬🇾' },
  { code: '+593', name: 'EC', flag: '🇪🇨' },
  { code: '+594', name: 'GF', flag: '🇬🇫' },
  { code: '+595', name: 'PY', flag: '🇵🇾' },
  { code: '+596', name: 'MQ', flag: '🇲🇶' },
  { code: '+597', name: 'SR', flag: '🇸🇷' },
  { code: '+598', name: 'UY', flag: '🇺🇾' },
  { code: '+599', name: 'CW', flag: '🇨🇼' },
  { code: '+670', name: 'TL', flag: '🇹🇱' },
  { code: '+672', name: 'NF', flag: '🇳🇫' },
  { code: '+673', name: 'BN', flag: '🇧🇳' },
  { code: '+674', name: 'NR', flag: '🇳🇷' },
  { code: '+675', name: 'PG', flag: '🇵🇬' },
  { code: '+676', name: 'TO', flag: '🇹🇴' },
  { code: '+677', name: 'SB', flag: '🇸🇧' },
  { code: '+678', name: 'VU', flag: '🇻🇺' },
  { code: '+679', name: 'FJ', flag: '🇫🇯' },
  { code: '+680', name: 'PW', flag: '🇵🇼' },
  { code: '+681', name: 'WF', flag: '🇼🇫' },
  { code: '+682', name: 'CK', flag: '🇨🇰' },
  { code: '+683', name: 'NU', flag: '🇳🇺' },
  { code: '+685', name: 'WS', flag: '🇼🇸' },
  { code: '+686', name: 'KI', flag: '🇰🇮' },
  { code: '+687', name: 'NC', flag: '🇳🇨' },
  { code: '+688', name: 'TV', flag: '🇹🇻' },
  { code: '+689', name: 'PF', flag: '🇵🇫' },
  { code: '+690', name: 'TK', flag: '🇹🇰' },
  { code: '+691', name: 'FM', flag: '🇫🇲' },
  { code: '+692', name: 'MH', flag: '🇲🇭' },
  { code: '+850', name: 'KP', flag: '🇰🇵' },
  { code: '+852', name: 'HK', flag: '🇭🇰' },
  { code: '+853', name: 'MO', flag: '🇲🇴' },
  { code: '+855', name: 'KH', flag: '🇰🇭' },
  { code: '+856', name: 'LA', flag: '🇱🇦' },
  { code: '+880', name: 'BD', flag: '🇧🇩' },
  { code: '+886', name: 'TW', flag: '🇹🇼' },
  { code: '+960', name: 'MV', flag: '🇲🇻' },
  { code: '+961', name: 'LB', flag: '🇱🇧' },
  { code: '+962', name: 'JO', flag: '🇯🇴' },
  { code: '+963', name: 'SY', flag: '🇸🇾' },
  { code: '+964', name: 'IQ', flag: '🇮🇶' },
  { code: '+965', name: 'KW', flag: '🇰🇼' },
  { code: '+966', name: 'SA', flag: '🇸🇦' },
  { code: '+967', name: 'YE', flag: '🇾🇪' },
  { code: '+968', name: 'OM', flag: '🇴🇲' },
  { code: '+970', name: 'PS', flag: '🇵🇸' },
  { code: '+971', name: 'AE', flag: '🇦🇪' },
  { code: '+972', name: 'IL', flag: '🇮🇱' },
  { code: '+973', name: 'BH', flag: '🇧🇭' },
  { code: '+974', name: 'QA', flag: '🇶🇦' },
  { code: '+975', name: 'BT', flag: '🇧🇹' },
  { code: '+976', name: 'MN', flag: '🇲🇳' },
  { code: '+977', name: 'NP', flag: '🇳🇵' },
  { code: '+992', name: 'TJ', flag: '🇹🇯' },
  { code: '+993', name: 'TM', flag: '🇹🇲' },
  { code: '+994', name: 'AZ', flag: '🇦🇿' },
  { code: '+995', name: 'GE', flag: '🇬🇪' },
  { code: '+996', name: 'KG', flag: '🇰🇬' },
  { code: '+998', name: 'UZ', flag: '🇺🇿' },
  { code: '+1242', name: 'BS', flag: '🇧🇸' },
  { code: '+1246', name: 'BB', flag: '🇧🇧' },
  { code: '+1264', name: 'AI', flag: '🇦🇮' },
  { code: '+1268', name: 'AG', flag: '🇦🇬' },
  { code: '+1284', name: 'VG', flag: '🇻🇬' },
  { code: '+1340', name: 'VI', flag: '🇻🇮' },
  { code: '+1345', name: 'KY', flag: '🇰🇾' },
  { code: '+1441', name: 'BM', flag: '🇧🇲' },
  { code: '+1473', name: 'GD', flag: '🇬🇩' },
  { code: '+1649', name: 'TC', flag: '🇹🇨' },
  { code: '+1664', name: 'MS', flag: '🇲🇸' },
  { code: '+1671', name: 'GU', flag: '🇬🇺' },
  { code: '+1684', name: 'AS', flag: '🇦🇸' },
  { code: '+1758', name: 'LC', flag: '🇱🇨' },
  { code: '+1767', name: 'DM', flag: '🇩🇲' },
  { code: '+1784', name: 'VC', flag: '🇻🇨' },
  { code: '+1787', name: 'PR', flag: '🇵🇷' },
  { code: '+1809', name: 'DO', flag: '🇩🇴' },
  { code: '+1868', name: 'TT', flag: '🇹🇹' },
  { code: '+1869', name: 'KN', flag: '🇰🇳' },
  { code: '+1876', name: 'JM', flag: '🇯🇲' },
  { code: '+1939', name: 'PR', flag: '🇵🇷' },
]

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone')
  const [selectedCountry, setSelectedCountry] = useState(countries[2])
  const [phoneNumber, setPhoneNumber] = useState('')
  const [email, setEmail] = useState('')
  const [showCountryDropdown, setShowCountryDropdown] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [otpVerified, setOtpVerified] = useState(false)

  const validateInput = () => {
    if (loginMethod === 'phone') {
      if (!phoneNumber.trim()) {
        setError('Please enter your phone number')
        return false
      }
      if (phoneNumber.length < 10) {
        setError('Please enter a valid phone number')
        return false
      }
    } else {
      if (!email.trim()) {
        setError('Please enter your email address')
        return false
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        setError('Please enter a valid email address')
        return false
      }
    }
    return true
  }

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (!validateInput()) {
      return
    }

    setIsLoading(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      setOtpSent(true)
      setError('')
    } catch (err) {
      setError('Failed to send OTP. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyOtp = async () => {
    if (!otp.trim()) {
      setError('Please enter the OTP')
      return
    }

    if (otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Simulate OTP verification (any 6-digit number works for demo)
      if (otp.length === 6) {
        setOtpVerified(true)
        setError('')
      } else {
        setError('Invalid OTP. Please try again.')
      }
    } catch (err) {
      setError('OTP verification failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogin = async () => {
    setIsLoading(true)
    setError('')

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const userIdentifier = loginMethod === 'phone' 
        ? `${selectedCountry.code}${phoneNumber}`
        : email
      
      login(userIdentifier)
      router.push('/')
    } catch (err) {
      setError('Login failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCloseError = () => {
    setError('')
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to WhatsApp</h1>
          <p className="text-gray-600">Sign in to your account</p>
        </div>

        {/* Login Method Toggle */}
        <div className="mb-6">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              type="button"
              onClick={() => {
                setLoginMethod('phone')
                setError('')
                setOtpSent(false)
                setOtpVerified(false)
              }}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                loginMethod === 'phone'
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Phone className="w-4 h-4 inline mr-2" />
              Phone
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginMethod('email')
                setError('')
                setOtpSent(false)
                setOtpVerified(false)
              }}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                loginMethod === 'email'
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Mail className="w-4 h-4 inline mr-2" />
              Email
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSendOtp} className="space-y-6">
          {/* Phone Number or Email */}
          {loginMethod === 'phone' ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <div className="flex">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                    className="flex items-center px-3 py-2 border border-r-0 border-gray-300 rounded-l-lg bg-gray-50 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  >
                    <span className="mr-2">{selectedCountry.flag}</span>
                    <span className="text-sm font-medium">{selectedCountry.code}</span>
                    <Globe className="w-4 h-4 ml-1 text-gray-500" />
                  </button>
                  
                  {showCountryDropdown && (
                    <div className="absolute z-10 w-64 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      <div className="max-h-48 overflow-y-auto">
                        {countries.map((country) => (
                          <button
                            key={country.code}
                            type="button"
                            onClick={() => {
                              setSelectedCountry(country)
                              setShowCountryDropdown(false)
                            }}
                            className="w-full flex items-center px-3 py-2 text-sm hover:bg-gray-100 focus:outline-none focus:bg-gray-100"
                          >
                            <span className="mr-3">{country.flag}</span>
                            <span className="flex-1 text-left">{country.code}</span>
                            <span className="text-gray-500 text-xs">{country.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex-1 relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter phone number"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    required
                  />
                </div>
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  required
                />
              </div>
            </div>
          )}

          {/* OTP Section */}
          {otpSent && !otpVerified && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter OTP
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter 6-digit OTP"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-center text-lg tracking-widest"
                  maxLength={6}
                />
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  disabled={isLoading || otp.length !== 6}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? 'Verifying...' : 'Verify'}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                OTP sent to {loginMethod === 'phone' ? `${selectedCountry.code}${phoneNumber}` : email}
              </p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <ErrorMessage 
              message={error} 
              onClose={handleCloseError}
              className="mb-4"
            />
          )}

          {/* Action Buttons */}
          {!otpSent ? (
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Sending OTP...
                </div>
              ) : (
                'Send OTP'
              )}
            </button>
          ) : otpVerified ? (
            <button
              type="button"
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full bg-green-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Signing in...
                </div>
              ) : (
                'Sign In'
              )}
            </button>
          ) : null}
        </form>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <Link href="/signup" className="text-green-600 hover:text-green-700 font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
    </ErrorBoundary>
  )
}
