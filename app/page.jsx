import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, Calendar, MapPin, Users, BookOpen, Award, Phone, Mail, Clock } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header
        className="bg-gradient-to-r from-blue-900 to-blue-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div
                className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-blue-900" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Fiat Lux Academe</h1>
                <p className="text-blue-200 text-sm">Cavite</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="#about" className="hover:text-yellow-300 transition-colors">
                About
              </Link>
              <Link href="#registration" className="hover:text-yellow-300 transition-colors">
                Registration
              </Link>
              <Link href="#enroll" className="hover:text-yellow-300 transition-colors">
                How to Enroll
              </Link>
              <Button
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white hover:text-blue-900">
                Log in
              </Button>
            </nav>
          </div>
        </div>
      </header>
      {/* Hero Section */}
      <section className="relative">
        <div className="relative h-[600px] overflow-hidden">
          <Image
            src="/images/school-building.jpg"
            alt="Fiat Lux Academe Campus Building"
            fill
            className="object-cover"
            priority />
          <div
            className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl text-white">
                <h2 className="text-5xl font-bold mb-6 leading-tight">
                  Excellence in Education
                  <span className="block text-yellow-300">Shaping Tomorrow's Leaders</span>
                </h2>
                <p className="text-xl mb-8 text-blue-100">
                  Discover a world-class education at Fiat Lux Academe, where academic excellence meets character
                  development in the heart of Cavite.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-semibold">
                    Apply Now
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-900">
                    Take a Virtual Tour
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Quick Stats */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div
                className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-3xl font-bold text-blue-900">2,500+</h3>
              <p className="text-gray-600">Students</p>
            </div>
            <div className="text-center">
              <div
                className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-3xl font-bold text-blue-900">150+</h3>
              <p className="text-gray-600">Faculty</p>
            </div>
            <div className="text-center">
              <div
                className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-3xl font-bold text-blue-900">25+</h3>
              <p className="text-gray-600">Years of Excellence</p>
            </div>
            <div className="text-center">
              <div
                className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-3xl font-bold text-blue-900">50+</h3>
              <p className="text-gray-600">Programs</p>
            </div>
          </div>
        </div>
      </section>
      {/* Main Content Sections */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Latest News and Events */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <CardTitle className="text-blue-900">Latest News and Events</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <Badge variant="secondary" className="mb-2">
                    New
                  </Badge>
                  <h4 className="font-semibold text-gray-900">Schedule of Classes</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Schedule of Onsite Classes for Academic Year 2024-2025 now available.
                  </p>
                  <p className="text-xs text-gray-500">Posted 2 days ago</p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <Badge variant="outline" className="mb-2">
                    Event
                  </Badge>
                  <h4 className="font-semibold text-gray-900">Enrollment Period Extended</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Extended enrollment period for new and returning students until March 15.
                  </p>
                  <p className="text-xs text-gray-500">Posted 1 week ago</p>
                </div>
                <Button variant="outline" className="w-full">
                  View All News
                </Button>
              </CardContent>
            </Card>

            {/* Announcements */}
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Bell className="w-5 h-5 text-yellow-600" />
                  <CardTitle className="text-blue-900">Announcements</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                    <p className="text-sm font-medium text-gray-900">Important Notice</p>
                    <p className="text-xs text-gray-600 mt-1">New health protocols in effect starting next week.</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                    <p className="text-sm font-medium text-gray-900">Library Hours</p>
                    <p className="text-xs text-gray-600 mt-1">Extended library hours during exam period.</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4">
                  View All
                </Button>
              </CardContent>
            </Card>

            {/* School Advisory */}
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-green-600" />
                  <CardTitle className="text-blue-900">School Advisory</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">Weather Update</p>
                    <p className="text-xs text-gray-600 mt-1">
                      Classes will proceed as scheduled despite weather conditions.
                    </p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">Transportation</p>
                    <p className="text-xs text-gray-600 mt-1">School bus schedule updated for the new semester.</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4">
                  View All
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* Programs Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">Academic Programs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our comprehensive range of academic programs designed to prepare students for success.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div
                  className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-blue-900">Elementary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Building strong foundations in core subjects with innovative teaching methods.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Mathematics & Science</li>
                  <li>• Language Arts</li>
                  <li>• Social Studies</li>
                  <li>• Arts & Music</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div
                  className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-yellow-600" />
                </div>
                <CardTitle className="text-blue-900">High School</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Comprehensive secondary education preparing students for higher learning.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• STEM Track</li>
                  <li>• ABM Track</li>
                  <li>• HUMSS Track</li>
                  <li>• GAS Track</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div
                  className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle className="text-blue-900">Special Programs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Enhanced learning opportunities for gifted and talented students.</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Honors Program</li>
                  <li>• Leadership Training</li>
                  <li>• International Exchange</li>
                  <li>• Research Projects</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* How to Find Us */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">How to Find Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Located in the heart of Cavite, our campus is easily accessible by various modes of transportation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-red-500" />
                    <span>Campus Location</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Fiat Lux Academe - Dasma Campus</h4>
                    <p className="text-gray-600 text-sm">123 Education Avenue, Dasmariñas, Cavite, Philippines</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-blue-600" />
                      <span className="text-sm">(046) 123-4567</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-blue-600" />
                      <span className="text-sm">info@fiatluxacademe.com</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-medium text-gray-900">Office Hours:</h5>
                    <div className="text-sm text-gray-600">
                      <p>Monday - Friday: 7:00 AM - 5:00 PM</p>
                      <p>Saturday: 8:00 AM - 12:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>

                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Get Directions</Button>
                </CardContent>
              </Card>
            </div>

            <div className="bg-gray-200 rounded-lg h-80 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MapPin className="w-12 h-12 mx-auto mb-2" />
                <p className="font-medium">Interactive Map</p>
                <p className="text-sm">Campus location and directions</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-blue-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div
                  className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-blue-900" />
                </div>
                <span className="font-bold">Fiat Lux Academe</span>
              </div>
              <p className="text-blue-200 text-sm mb-4">
                Committed to excellence in education and character development since 1999.
              </p>
              <p className="text-blue-200 text-xs">"Let there be light" - Illuminating minds, shaping futures.</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-blue-200">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Admissions
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Academic Programs
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Faculty & Staff
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    News & Events
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Student Life</h4>
              <ul className="space-y-2 text-sm text-blue-200">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Campus Life
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Student Organizations
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Sports & Athletics
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Library Services
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Student Portal
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-sm text-blue-200">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <p>123 Education Avenue, Dasmariñas, Cavite, Philippines</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <p>(046) 123-4567</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <p>info@fiatluxacademe.com</p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-200 text-sm">
            <p>&copy; 2024 Fiat Lux Academe. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
