import { useState, useEffect } from 'react'
import { supabase } from '@/integrations/supabase'
import { Save, Smartphone, Palette, Upload } from 'lucide-react'

// Types based on the database schema
interface Dealership {
    id: string;
    dealer_name: string;
    dealer_code: string;
    primary_color: string;
    secondary_color: string;
    accent_color: string;
    contact_email: string | null;
    contact_phone: string | null;
    dealer_logo_url: string | null;
}

export default function BrandingPage() {
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [dealership, setDealership] = useState<Dealership | null>(null)
    const [uploading, setUploading] = useState(false)

    // Load dealership data
    useEffect(() => {
        async function loadData() {
            try {
                const { data: { user } } = await supabase.auth.getUser()
                if (!user) return

                // 1. Get profile to find dealership_id
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('dealership_id')
                    .eq('id', user.id)
                    .single()

                if (profile?.dealership_id) {
                    // 2. Get dealership details
                    const { data: dealer } = await supabase
                        .from('dealerships')
                        .select('*')
                        .eq('id', profile.dealership_id)
                        .single()

                    if (dealer) setDealership(dealer as Dealership)
                }
            } catch (error) {
                console.error('Error loading branding:', error)
            } finally {
                setLoading(false)
            }
        }
        loadData()
    }, [])

    const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0 || !dealership) return

        setUploading(true)
        const file = e.target.files[0]
        const fileExt = file.name.split('.').pop()
        const filePath = `${dealership.id}/logo.${fileExt}`

        try {
            const { error: uploadError } = await supabase.storage
                .from('dealership-logos')
                .upload(filePath, file, { upsert: true })

            if (uploadError) throw uploadError

            const { data: { publicUrl } } = supabase.storage
                .from('dealership-logos')
                .getPublicUrl(filePath)

            // Update state immediately for preview
            setDealership({ ...dealership, dealer_logo_url: publicUrl })

        } catch (error) {
            alert('Error uploading logo: ' + (error as Error).message)
        } finally {
            setUploading(false)
        }
    }

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!dealership) return

        setSaving(true)
        try {
            const { error } = await supabase
                .from('dealerships')
                .update({
                    dealer_name: dealership.dealer_name,
                    primary_color: dealership.primary_color,
                    secondary_color: dealership.secondary_color,
                    accent_color: dealership.accent_color,
                    contact_email: dealership.contact_email,
                    contact_phone: dealership.contact_phone,
                    dealer_logo_url: dealership.dealer_logo_url
                })
                .eq('id', dealership.id)

            if (error) throw error
            alert('Branding updated successfully!')
        } catch (error) {
            alert('Error updating branding: ' + (error as Error).message)
        } finally {
            setSaving(false)
        }
    }

    if (loading) return <div className="p-8">Loading...</div>
    if (!dealership) return <div className="p-8">No dealership associated with this account.</div>

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">App Branding</h1>
                    <p className="text-gray-500 mt-1">Customize how your customers see the LotLink app</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                    <Save className="w-4 h-4" />
                    {saving ? 'Saving...' : 'Save Changes'}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Settings Form */}
                <div className="lg:col-span-2 space-y-6">

                    {/* General Info */}
                    <div className="bg-white p-6 rounded-xl border shadow-sm">
                        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <Smartphone className="w-5 h-5 text-gray-500" />
                            General Info
                        </h2>
                        <div className="grid gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Dealer Name (App Title)
                                </label>
                                <input
                                    type="text"
                                    value={dealership.dealer_name}
                                    onChange={(e) => setDealership({ ...dealership, dealer_name: e.target.value })}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Support Email
                                    </label>
                                    <input
                                        type="email"
                                        value={dealership.contact_email || ''}
                                        onChange={(e) => setDealership({ ...dealership, contact_email: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Support Phone
                                    </label>
                                    <input
                                        type="tel"
                                        value={dealership.contact_phone || ''}
                                        onChange={(e) => setDealership({ ...dealership, contact_phone: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Dealership Logo</label>
                                <div className="flex items-start gap-4">
                                    <div className="w-20 h-20 bg-gray-100 rounded-lg border flex items-center justify-center overflow-hidden">
                                        {dealership.dealer_logo_url ? (
                                            <img src={dealership.dealer_logo_url} alt="Logo" className="w-full h-full object-contain" />
                                        ) : (
                                            <Smartphone className="w-8 h-8 text-gray-300" />
                                        )}
                                    </div>
                                    <div>
                                        <label className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg cursor-pointer hover:bg-gray-200">
                                            <Upload className="w-4 h-4" />
                                            {uploading ? 'Uploading...' : 'Upload Logo'}
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={handleLogoUpload}
                                                disabled={uploading}
                                            />
                                        </label>
                                        <p className="text-xs text-gray-500 mt-2">Recommended: 200x200px PNG or JPG</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Colors */}
                    <div className="bg-white p-6 rounded-xl border shadow-sm">
                        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <Palette className="w-5 h-5 text-gray-500" />
                            App Colors
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Primary Color</label>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="color"
                                        value={dealership.primary_color}
                                        onChange={(e) => setDealership({ ...dealership, primary_color: e.target.value })}
                                        className="h-10 w-20 p-1 rounded border cursor-pointer"
                                    />
                                    <span className="text-sm font-mono text-gray-500">{dealership.primary_color}</span>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Headers, main buttons</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Color</label>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="color"
                                        value={dealership.secondary_color}
                                        onChange={(e) => setDealership({ ...dealership, secondary_color: e.target.value })}
                                        className="h-10 w-20 p-1 rounded border cursor-pointer"
                                    />
                                    <span className="text-sm font-mono text-gray-500">{dealership.secondary_color}</span>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Accents, highlights</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Accent Color</label>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="color"
                                        value={dealership.accent_color}
                                        onChange={(e) => setDealership({ ...dealership, accent_color: e.target.value })}
                                        className="h-10 w-20 p-1 rounded border cursor-pointer"
                                    />
                                    <span className="text-sm font-mono text-gray-500">{dealership.accent_color}</span>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Notifications, warnings</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Live Preview */}
                <div className="lg:col-span-1">
                    <div className="sticky top-8">
                        <h2 className="text-lg font-semibold mb-4">App Preview</h2>
                        <div className="border-8 border-gray-800 rounded-[3rem] overflow-hidden shadow-2xl bg-white max-w-[300px] mx-auto relative aspect-[9/19]">
                            {/* Fake Status Bar */}
                            <div className="h-6 bg-black text-white text-[10px] flex justify-between px-4 items-center">
                                <span>9:41</span>
                                <span>Signal</span>
                            </div>

                            {/* App Content */}
                            <div className="h-full flex flex-col">
                                {/* Header */}
                                <div style={{ backgroundColor: dealership.primary_color }} className="p-4 pt-8 text-white">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                                            {dealership.dealer_logo_url ? (
                                                <img src={dealership.dealer_logo_url} alt="Logo" className="w-full h-full object-contain" />
                                            ) : (
                                                <span className="text-xl font-bold">L</span>
                                            )}
                                        </div>
                                        <div>
                                            <div className="font-bold text-lg leading-none">{dealership.dealer_name}</div>
                                            <div className="text-xs opacity-80 mt-1">Service Portal</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Body */}
                                <div className="flex-1 bg-gray-50 p-4 space-y-4">
                                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                        <div className="h-2 w-24 bg-gray-200 rounded mb-2"></div>
                                        <div className="h-24 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-sm">
                                            Banner Image
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="aspect-square bg-white rounded-xl shadow-sm border border-gray-100 p-3 flex flex-col items-center justify-center gap-2">
                                            <div style={{ color: dealership.primary_color }} className="w-8 h-8 rounded-full bg-opacity-10 flex items-center justify-center">
                                                📅
                                            </div>
                                            <span className="text-xs font-medium">Book Service</span>
                                        </div>
                                        <div className="aspect-square bg-white rounded-xl shadow-sm border border-gray-100 p-3 flex flex-col items-center justify-center gap-2">
                                            <div style={{ color: dealership.primary_color }} className="w-8 h-8 rounded-full bg-opacity-10 flex items-center justify-center">
                                                🛠️
                                            </div>
                                            <span className="text-xs font-medium">My Orders</span>
                                        </div>
                                    </div>

                                    <button
                                        style={{ backgroundColor: dealership.secondary_color }}
                                        className="w-full py-3 rounded-xl text-white font-medium text-sm shadow-sm"
                                    >
                                        Schedule Appointment
                                    </button>
                                </div>

                                {/* Tab Bar */}
                                <div className="bg-white border-t p-2 flex justify-around">
                                    <div style={{ color: dealership.primary_color }} className="flex flex-col items-center">
                                        <div className="w-5 h-5 bg-current opacity-20 rounded mb-1"></div>
                                        <span className="text-[10px] font-medium">Home</span>
                                    </div>
                                    <div className="flex flex-col items-center text-gray-400">
                                        <div className="w-5 h-5 bg-current opacity-20 rounded mb-1"></div>
                                        <span className="text-[10px]">Shop</span>
                                    </div>
                                    <div className="flex flex-col items-center text-gray-400">
                                        <div className="w-5 h-5 bg-current opacity-20 rounded mb-1"></div>
                                        <span className="text-[10px]">Profile</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

