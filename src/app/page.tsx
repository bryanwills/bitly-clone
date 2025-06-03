'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { nanoid } from 'nanoid';
import { Link, QrCode, BarChart3, Zap, Users, Star, ChevronRight, Globe, Shield, MousePointer } from 'lucide-react';
import QRCodeLib from 'qrcode';

interface ShortenedUrl {
  id: string;
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  createdAt: Date;
  clicks: number;
  qrCode?: string;
}

export default function HomePage() {
  const [url, setUrl] = useState('');
  const [shortenedUrls, setShortenedUrls] = useState<ShortenedUrl[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'link' | 'qr'>('link');

  const shortenUrl = async () => {
    if (!url || !isValidUrl(url)) return;

    setIsLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const shortCode = nanoid(8);
    const shortUrl = `bryanwills.dev/${shortCode}`;

    // Generate QR code
    let qrCode = '';
    try {
      qrCode = await QRCodeLib.toDataURL(`https://${shortUrl}`, {
        errorCorrectionLevel: 'M',
        margin: 1,
        color: {
          dark: '#081f3d',
          light: '#FFFFFF'
        }
      });
    } catch (error) {
      console.error('QR code generation failed:', error);
    }

    const newUrl: ShortenedUrl = {
      id: nanoid(),
      originalUrl: url,
      shortCode,
      shortUrl,
      createdAt: new Date(),
      clicks: 0,
      qrCode
    };

    setShortenedUrls(prev => [newUrl, ...prev]);
    setUrl('');
    setIsLoading(false);
  };

  const isValidUrl = (string: string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const downloadQRCode = (qrCode: string, shortCode: string) => {
    const link = document.createElement('a');
    link.href = qrCode;
    link.download = `qr-code-${shortCode}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="bg-navy px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Link className="h-8 w-8 text-orange" />
            <span className="text-2xl font-bold text-white">bryanwills</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button className="text-white hover:text-orange transition-colors">Platform</button>
            <button className="text-white hover:text-orange transition-colors">Solutions</button>
            <button className="text-white hover:text-orange transition-colors">Pricing</button>
            <button className="text-white hover:text-orange transition-colors">Resources</button>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="text-white hover:text-orange">
              Log in
            </Button>
            <Button className="bg-orange hover:bg-orange/90 text-white">
              Sign up Free
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-gradient py-20 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Build stronger digital connections
          </h1>

          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto text-gray-200">
            Use our URL shortener, QR Codes, and landing pages to engage your audience and connect them to the right
            information. Build, edit, and track everything inside the BryanWills Connections Platform.
          </p>

          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-white/10 rounded-lg p-1 flex">
              <button
                onClick={() => setActiveTab('link')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-md font-medium transition-colors ${
                  activeTab === 'link' ? 'bg-white text-navy' : 'text-white hover:bg-white/10'
                }`}
              >
                <Link className="h-5 w-5" />
                <span>Short link</span>
              </button>
              <button
                onClick={() => setActiveTab('qr')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-md font-medium transition-colors ${
                  activeTab === 'qr' ? 'bg-white text-navy' : 'text-white hover:bg-white/10'
                }`}
              >
                <QrCode className="h-5 w-5" />
                <span>QR Code</span>
              </button>
            </div>
          </div>

          {/* URL Shortening Form */}
          <Card className="max-w-4xl mx-auto bg-white/95 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-navy">
                {activeTab === 'link' ? 'Shorten a long link' : 'Create a QR Code'}
              </CardTitle>
              <CardDescription>No credit card required.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <Input
                  type="url"
                  placeholder="Paste your long link here"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="flex-1 text-lg py-6"
                />
                <Button
                  onClick={shortenUrl}
                  disabled={!url || !isValidUrl(url) || isLoading}
                  className="bg-orange hover:bg-orange/90 text-white px-8 py-6 text-lg"
                >
                  {isLoading ? 'Creating...' : (activeTab === 'link' ? 'Get your link for free' : 'Create QR Code')}
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </div>

              <p className="text-sm text-gray-600 mt-4">
                Upgrade to use a custom domain
              </p>

              {/* Recent shortened URLs */}
              {shortenedUrls.length > 0 && (
                <div className="mt-8 space-y-4">
                  {shortenedUrls.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        {item.qrCode && activeTab === 'qr' && (
                          <img src={item.qrCode} alt="QR Code" className="w-16 h-16" />
                        )}
                        <div>
                          <p className="font-medium text-navy">{item.shortUrl}</p>
                          <p className="text-sm text-gray-600 truncate max-w-md">{item.originalUrl}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyToClipboard(`https://${item.shortUrl}`)}
                        >
                          Copy
                        </Button>
                        {item.qrCode && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => item.qrCode && downloadQRCode(item.qrCode, item.shortCode)}
                          >
                            Download QR
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Free plan features */}
          <div className="mt-12">
            <p className="text-lg mb-4">Sign up for free. Your free plan includes:</p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-orange">✓</span>
                <span>5 short links/month</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-orange">✓</span>
                <span>3 custom back-halves/month</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-orange">✓</span>
                <span>Unlimited link clicks</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo Strip */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center space-x-12 opacity-60">
            <div className="text-2xl font-bold text-gray-400">Curology</div>
            <div className="text-2xl font-bold text-gray-400">Novasol</div>
            <div className="text-2xl font-bold text-gray-400">RadPower</div>
            <div className="text-2xl font-bold text-gray-400">Marriott</div>
            <div className="text-2xl font-bold text-gray-400">NYTimes</div>
            <div className="text-2xl font-bold text-gray-400">Smalls</div>
          </div>
        </div>
      </section>

      {/* Platform Section */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Badge className="mb-6 bg-gray-200 text-gray-600">GREAT CONNECTIONS START WITH A CLICK OR SCAN</Badge>

          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">
            The BryanWills Connections Platform
          </h2>

          <p className="text-xl text-gray-700 mb-12 max-w-4xl mx-auto">
            All the products you need to build brand connections, manage links and QR Codes, and
            connect with audiences everywhere, in a single unified platform.
          </p>

          <div className="flex justify-center gap-4 mb-16">
            <Button className="bg-orange hover:bg-orange/90 text-white">
              Get started for free
            </Button>
            <Button variant="outline" className="border-navy text-navy">
              Get a quote
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-left">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <Link className="h-8 w-8 text-orange" />
                  <CardTitle className="text-navy">URL Shortener</CardTitle>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
                <CardDescription>
                  A comprehensive solution to help make every point of connection between your content and your audience more powerful.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-gray-600 mb-6">
                  <p>• URL shortening at scale</p>
                  <p>• AI-generated custom domains</p>
                  <p>• URL redirects</p>
                  <p>• Advanced analytics & tracking</p>
                </div>
                <Button variant="outline" className="w-full">Learn more</Button>
              </CardContent>
            </Card>

            <Card className="text-left">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <QrCode className="h-8 w-8 text-orange" />
                  <CardTitle className="text-navy">QR Codes</CardTitle>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
                <CardDescription>
                  QR Code solutions for every customer, business and brand experience.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-gray-600 mb-6">
                  <p>• Fully customizable QR Codes</p>
                  <p>• Dynamic QR Codes</p>
                  <p>• QR Code types & destination options</p>
                  <p>• Advanced analytics & tracking</p>
                </div>
                <Button variant="outline" className="w-full">Learn more</Button>
              </CardContent>
            </Card>

            <Card className="text-left">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <Globe className="h-8 w-8 text-orange" />
                  <CardTitle className="text-navy">Landing Pages</CardTitle>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
                <CardDescription>
                  BryanWills Pages helps you create engaging, mobile-optimized landing pages in minutes.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-gray-600 mb-6">
                  <p>• Custom URLs for social media</p>
                  <p>• Customizable landing page</p>
                  <p>• Easy-to-manage links</p>
                  <p>• Link and landing page tracking</p>
                </div>
                <Button variant="outline" className="w-full">Learn more</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-navy mb-16">
            Adopted and loved by millions of users for over a decade
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-gray-100 rounded-2xl p-8">
              <Users className="h-12 w-12 text-orange mb-4 mx-auto" />
              <div className="text-4xl font-bold text-navy mb-2">500K+</div>
              <div className="text-gray-600">Global paying customers</div>
            </div>

            <div className="bg-gray-100 rounded-2xl p-8">
              <Link className="h-12 w-12 text-orange mb-4 mx-auto" />
              <div className="text-4xl font-bold text-navy mb-2">256M</div>
              <div className="text-gray-600">Links & QR Codes created monthly</div>
            </div>

            <div className="bg-gray-100 rounded-2xl p-8">
              <Zap className="h-12 w-12 text-orange mb-4 mx-auto" />
              <div className="text-4xl font-bold text-navy mb-2">800+</div>
              <div className="text-gray-600">App integrations</div>
            </div>

            <div className="bg-gray-100 rounded-2xl p-8">
              <MousePointer className="h-12 w-12 text-orange mb-4 mx-auto" />
              <div className="text-4xl font-bold text-navy mb-2">10B</div>
              <div className="text-gray-600">Connections (clicks & scans monthly)</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-orange py-20 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            More than a link shortener
          </h2>

          <p className="text-xl mb-12 max-w-4xl mx-auto">
            Knowing how your clicks and scans are performing should be as easy as making them.
            Track, analyze, and optimize all your connections in one place.
          </p>

          <Button className="bg-navy hover:bg-navy/90 text-white">
            Get started for free
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-5 gap-8">
            <div>
              <h3 className="text-orange font-bold mb-4">Why BryanWills?</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>Integrations & API</li>
                <li>Enterprise Class</li>
                <li>Pricing</li>
              </ul>
            </div>

            <div>
              <h3 className="text-orange font-bold mb-4">Products</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>URL Shortener</li>
                <li>QR Code Generator</li>
                <li>Analytics</li>
                <li>Pages</li>
              </ul>
            </div>

            <div>
              <h3 className="text-orange font-bold mb-4">Solutions</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>Retail</li>
                <li>Consumer Packaged Goods</li>
                <li>Hospitality</li>
                <li>Media & Entertainment</li>
              </ul>
            </div>

            <div>
              <h3 className="text-orange font-bold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>Blog</li>
                <li>Resource Library</li>
                <li>Developers</li>
                <li>Help Center</li>
              </ul>
            </div>

            <div>
              <h3 className="text-orange font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>About BryanWills</li>
                <li>Careers</li>
                <li>Partners</li>
                <li>Press</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Link className="h-8 w-8 text-orange" />
              <span className="text-2xl font-bold">bryanwills</span>
            </div>

            <div className="text-sm text-gray-400">
              © 2025 BryanWills | Handmade with ❤️ in the cloud
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
