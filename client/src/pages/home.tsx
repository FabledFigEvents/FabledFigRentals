import { useState, useEffect } from "react";
import { Star, Truck, Headphones, Phone, Mail, Clock, MapPin, CheckSquare, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/navigation";
import QuoteModal from "@/components/quote-modal";
import Footer from "@/components/footer";
import { BUSINESS_INFO, SERVICE_AREAS, RENTAL_CATEGORIES, FAQ_ITEMS, GALLERY_IMAGES } from "@/lib/constants";

export default function Home() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    eventDate: "",
    eventType: "",
    guestCount: "",
    message: ""
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement contact form submission
    alert("Thank you for your message! We'll get back to you within 24 hours.");
    setContactForm({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      eventDate: "",
      eventType: "",
      guestCount: "",
      message: ""
    });
  };

  const handleContactChange = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    document.title = `${BUSINESS_INFO.name} - Premium Event Rentals in Austin, TX`;
    
    // Set meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 
        'Premium event rental services in Austin, Texas. Tables, chairs, tents, lighting, and décor for weddings and special events. Serving Austin metro area within 50 miles.'
      );
    }
  }, []);

  return (
    <div className="bg-cream-light font-sans">
      <Navigation onOpenQuote={() => setIsQuoteModalOpen(true)} />
      <QuoteModal 
        isOpen={isQuoteModalOpen} 
        onClose={() => setIsQuoteModalOpen(false)} 
      />

      {/* Hero Section */}
      <section id="home" className="pt-16 lg:pt-20">
        <div className="relative bg-gradient-to-br from-forest-light via-forest-dark to-forest-accent text-white min-h-[85vh] flex items-center">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
              alt="Elegant outdoor wedding reception" 
              className="w-full h-full object-cover opacity-15"
              data-testid="img-hero-background"
            />
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute inset-0 z-5 overflow-hidden">
            <div className="absolute top-20 left-10 w-32 h-32 bg-gold-main/10 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-32 right-20 w-48 h-48 bg-forest-accent/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-gold-light/15 rounded-full blur-lg animate-pulse delay-500"></div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 text-center">
            <div className="max-w-5xl mx-auto">
              <div className="mb-8">
                <div className="inline-block bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-medium text-gold-light border border-white/20 mb-6">
                  Premium Event Rentals • Austin, Texas
                </div>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-serif font-bold mb-8 leading-tight tracking-tight" data-testid="text-hero-title">
                Transform Your Special <br />
                <span className="text-transparent bg-gradient-to-r from-gold-light to-gold-main bg-clip-text">Moments</span> into <br />
                Unforgettable Memories
              </h1>
              
              <p className="text-xl lg:text-2xl mb-12 opacity-95 leading-relaxed max-w-3xl mx-auto font-light" data-testid="text-hero-subtitle">
                {BUSINESS_INFO.subtitle}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Button
                  onClick={() => setIsQuoteModalOpen(true)}
                  className="bg-gradient-to-r from-gold-main to-gold-dark text-forest-dark px-10 py-5 rounded-xl font-semibold text-lg hover:from-gold-light hover:to-gold-main transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  data-testid="button-get-instant-quote"
                >
                  Get Instant Quote
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    const element = document.querySelector("#services");
                    if (element) {
                      const offset = element.offsetTop - 80;
                      window.scrollTo({ top: offset, behavior: "smooth" });
                    }
                  }}
                  className="border-2 border-white/50 text-white bg-white/10 backdrop-blur-sm px-10 py-5 rounded-xl font-semibold text-lg hover:bg-white hover:text-forest-dark transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  style={{ color: 'white' }}
                  data-testid="button-view-rentals"
                >
                  View Our Rentals
                </Button>
              </div>
              
              {/* Modern Statistics Bar */}
              <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
                <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="text-3xl font-bold text-gold-light mb-1">50+</div>
                  <div className="text-sm text-white/80 font-medium">Cities Served</div>
                </div>
                <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="text-3xl font-bold text-gold-light mb-1">Premium</div>
                  <div className="text-sm text-white/80 font-medium">Quality Rentals</div>
                </div>
                <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="text-3xl font-bold text-gold-light mb-1">24hr</div>
                  <div className="text-sm text-white/80 font-medium">Response Time</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service Highlights */}
        <div className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4" data-testid="text-why-choose-title">
                Why Choose Fabled Fig?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-why-choose-subtitle">
                Professional service, premium quality, and attention to detail that makes your event truly special
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6" data-testid="card-premium-quality">
                <div className="w-16 h-16 bg-forest-light text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Premium Quality</h3>
                <p className="text-gray-600">Meticulously maintained inventory with the latest styles and highest quality materials</p>
              </div>
              
              <div className="text-center p-6" data-testid="card-full-service">
                <div className="w-16 h-16 bg-forest-light text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Full-Service Delivery</h3>
                <p className="text-gray-600">Complete setup and breakdown services throughout the Austin metro area</p>
              </div>
              
              <div className="text-center p-6" data-testid="card-expert-support">
                <div className="w-16 h-16 bg-forest-light text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Headphones className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Expert Support</h3>
                <p className="text-gray-600">Dedicated event specialists to help plan and execute your perfect day</p>
              </div>
            </div>
          </div>
        </div>

        {/* Service Area Preview */}
        <div className="py-16 bg-cream-main">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4" data-testid="text-service-area-title">
                Serving the Greater Austin Area
              </h2>
              <p className="text-xl text-gray-600 mb-8" data-testid="text-service-area-subtitle">
                Professional event rental services within 50 miles of Austin
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {SERVICE_AREAS.slice(0, 6).map((area) => (
                  <span 
                    key={area}
                    className="bg-white px-4 py-2 rounded-full text-gray-700 font-medium"
                    data-testid={`badge-service-area-${area.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  >
                    {area}
                  </span>
                ))}
              </div>
              <Button
                variant="link"
                onClick={() => {
                  const element = document.querySelector("#service-area");
                  if (element) {
                    const offset = element.offsetTop - 80;
                    window.scrollTo({ top: offset, behavior: "smooth" });
                  }
                }}
                className="text-forest-dark font-semibold hover:text-forest-accent transition-colors duration-200"
                data-testid="link-view-complete-service-area"
              >
                View Complete Service Area →
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6" data-testid="text-our-story-title">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p data-testid="text-story-paragraph-1">
                  Fabled Fig Event Rentals was born from a passion for creating extraordinary experiences. We believe that every celebration deserves thoughtful attention to detail and the finest quality furnishings to bring your vision to life.
                </p>
                <p data-testid="text-story-paragraph-2">
                  Based in the heart of Austin, Texas, we've dedicated ourselves to curating a premium collection of event rentals that reflect both timeless elegance and contemporary style. From intimate dinner parties to grand wedding receptions, we're here to transform your special moments into unforgettable memories.
                </p>
                <p data-testid="text-story-paragraph-3">
                  Our commitment goes beyond just providing beautiful pieces. We're your partners in creating seamless, stress-free events that exceed your expectations and leave lasting impressions on your guests.
                </p>
              </div>
              
              <div className="mt-12">
                <h3 className="text-2xl font-serif font-semibold text-gray-900 mb-6" data-testid="text-our-values-title">
                  Our Values
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-forest-dark rounded-full mt-3 mr-4 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Excellence in Quality</h4>
                      <p className="text-gray-600">Every piece in our inventory meets the highest standards of quality and style.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-forest-dark rounded-full mt-3 mr-4 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Personalized Service</h4>
                      <p className="text-gray-600">We take time to understand your vision and provide tailored recommendations.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-forest-dark rounded-full mt-3 mr-4 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Reliable Partnership</h4>
                      <p className="text-gray-600">Count on us for punctual delivery, professional setup, and seamless coordination.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Elegant outdoor event setup" 
                className="rounded-xl shadow-lg w-full h-auto"
                data-testid="img-about-main"
              />
              <img 
                src="https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                alt="Professional event setup team" 
                className="rounded-xl shadow-lg w-full h-auto"
                data-testid="img-about-secondary"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-cream-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4" data-testid="text-rental-collection-title">
              Our Rental Collection
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-rental-collection-subtitle">
              Premium event rentals to bring your vision to life. From intimate gatherings to grand celebrations, we have everything you need.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(RENTAL_CATEGORIES).map(([key, category]) => (
              <Card key={key} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300" data-testid={`card-category-${key}`}>
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-48 object-cover"
                  data-testid={`img-category-${key}`}
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3" data-testid={`text-category-title-${key}`}>
                    {category.title}
                  </h3>
                  <p className="text-gray-600 mb-4" data-testid={`text-category-description-${key}`}>
                    {category.description}
                  </p>
                  <div className="space-y-2 text-sm">
                    {category.items.map((item, index) => (
                      <div key={index} className="flex justify-between">
                        <span className="text-gray-700" data-testid={`text-item-name-${key}-${index}`}>
                          {item.name}
                        </span>
                        <span className="text-forest-dark font-medium" data-testid={`text-item-price-${key}-${index}`}>
                          ${item.price}/{item.unit || "day"}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6" data-testid="text-custom-quote-message">
              Looking for something specific? We're constantly adding new items to our collection.
            </p>
            <Button
              onClick={() => setIsQuoteModalOpen(true)}
              className="bg-forest-dark text-white px-8 py-3 rounded-lg font-semibold hover:bg-forest-accent transition-colors duration-300"
              data-testid="button-get-custom-quote"
            >
              Get Custom Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4" data-testid="text-gallery-title">
              Event Gallery
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-gallery-subtitle">
              Inspiration from real events featuring our rental collection. See how our pieces come together to create unforgettable experiences.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {GALLERY_IMAGES.map((image, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                data-testid={`gallery-item-${index}`}
              >
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  data-testid={`img-gallery-${index}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-lg font-semibold" data-testid={`text-gallery-title-${index}`}>
                      {image.title}
                    </h3>
                    <p className="text-sm opacity-90" data-testid={`text-gallery-description-${index}`}>
                      {image.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center bg-cream-main rounded-xl p-12">
            <h3 className="text-2xl font-serif font-semibold text-gray-900 mb-4" data-testid="text-ready-to-create-title">
              Ready to Create Your Perfect Event?
            </h3>
            <p className="text-gray-600 mb-6" data-testid="text-ready-to-create-subtitle">
              Let us help bring your vision to life with our premium rental collection and professional service.
            </p>
            <Button
              onClick={() => setIsQuoteModalOpen(true)}
              className="bg-forest-dark text-white px-8 py-3 rounded-lg font-semibold hover:bg-forest-accent transition-colors duration-300"
              data-testid="button-start-planning"
            >
              Start Planning Your Event
            </Button>
          </div>
        </div>
      </section>

      {/* Service Area Section */}
      <section id="service-area" className="py-20 bg-cream-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4" data-testid="text-service-area-section-title">
              Our Service Area
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-service-area-section-subtitle">
              We proudly serve Austin and the surrounding metro area within a 50-mile radius. Professional delivery, setup, and breakdown services available throughout our coverage area.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Coverage Map Placeholder */}
            <Card className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center" data-testid="text-coverage-map-title">
                Coverage Map
              </h3>
              <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <MapPin className="h-16 w-16 mb-4 text-forest-light mx-auto" />
                  <p className="text-lg font-medium" data-testid="text-interactive-map">
                    Interactive Service Area Map
                  </p>
                  <p className="text-sm" data-testid="text-map-radius">
                    50-mile radius from Austin, TX
                  </p>
                </div>
              </div>
            </Card>
            
            {/* Cities and Services */}
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6" data-testid="text-cities-we-serve-title">
                Cities We Serve
              </h3>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="space-y-3">
                  {SERVICE_AREAS.slice(0, 6).map((area, index) => (
                    <div key={area} className="flex items-center" data-testid={`city-left-${index}`}>
                      <MapPin className="h-4 w-4 text-forest-dark mr-3" />
                      <span className="text-gray-700">{area}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {SERVICE_AREAS.slice(6).map((area, index) => (
                    <div key={area} className="flex items-center" data-testid={`city-right-${index}`}>
                      <MapPin className="h-4 w-4 text-forest-dark mr-3" />
                      <span className="text-gray-700">{area}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Delivery Services */}
              <Card className="bg-white rounded-xl p-6">
                <h4 className="text-xl font-semibold text-gray-900 mb-4" data-testid="text-delivery-services-title">
                  Delivery & Setup Services
                </h4>
                <div className="space-y-3">
                  <div className="flex items-start" data-testid="service-professional-delivery">
                    <Truck className="h-5 w-5 text-forest-dark mr-3 mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Professional Delivery</p>
                      <p className="text-gray-600 text-sm">Punctual delivery to your venue with careful handling</p>
                    </div>
                  </div>
                  <div className="flex items-start" data-testid="service-complete-setup">
                    <CheckSquare className="h-5 w-5 text-forest-dark mr-3 mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Complete Setup</p>
                      <p className="text-gray-600 text-sm">Full event setup according to your specifications</p>
                    </div>
                  </div>
                  <div className="flex items-start" data-testid="service-event-breakdown">
                    <CheckSquare className="h-5 w-5 text-forest-dark mr-3 mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Event Breakdown</p>
                      <p className="text-gray-600 text-sm">Post-event cleanup and equipment removal</p>
                    </div>
                  </div>
                </div>
              </Card>
              
              <div className="mt-8">
                <p className="text-gray-600 mb-4" data-testid="text-area-confirmation-message">
                  <strong>Not sure if we serve your area?</strong> Contact us directly to confirm coverage and discuss delivery options for your specific location.
                </p>
                <Button
                  variant="link"
                  onClick={() => {
                    const element = document.querySelector("#contact");
                    if (element) {
                      const offset = element.offsetTop - 80;
                      window.scrollTo({ top: offset, behavior: "smooth" });
                    }
                  }}
                  className="text-forest-dark font-semibold hover:text-forest-accent transition-colors duration-200 p-0"
                  data-testid="link-contact-area-confirmation"
                >
                  Contact Us for Area Confirmation →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4" data-testid="text-contact-title">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="text-contact-subtitle">
              Ready to start planning your event? Contact us for personalized service and detailed quotes.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6" data-testid="text-contact-information-title">
                  Contact Information
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start" data-testid="contact-phone">
                    <div className="w-12 h-12 bg-forest-light text-white rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                      <p className="text-gray-600">Call or text us directly</p>
                      <a 
                        href={`tel:${BUSINESS_INFO.phone.replace(/\D/g, '')}`}
                        className="text-forest-dark font-semibold hover:text-forest-accent transition-colors duration-200"
                        data-testid="link-contact-phone"
                      >
                        {BUSINESS_INFO.phone}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start" data-testid="contact-email">
                    <div className="w-12 h-12 bg-forest-light text-white rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                      <p className="text-gray-600">Send us your detailed requirements</p>
                      <a 
                        href={`mailto:${BUSINESS_INFO.email}`}
                        className="text-forest-dark font-semibold hover:text-forest-accent transition-colors duration-200"
                        data-testid="link-contact-email"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start" data-testid="contact-response-time">
                    <div className="w-12 h-12 bg-forest-light text-white rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Response Time</h4>
                      <p className="text-gray-600">We typically respond within 24 hours</p>
                      <p className="text-forest-dark font-semibold">Fast & Professional Service</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* FAQ */}
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6" data-testid="text-faq-title">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-4">
                  {FAQ_ITEMS.map((faq, index) => (
                    <div key={index} className="border-l-4 border-forest-light pl-4" data-testid={`faq-item-${index}`}>
                      <h4 className="font-semibold text-gray-900 mb-1" data-testid={`faq-question-${index}`}>
                        {faq.question}
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid={`faq-answer-${index}`}>
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <Card className="bg-cream-main rounded-xl p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6" data-testid="text-send-message-title">
                Send Us a Message
              </h3>
              <form onSubmit={handleContactSubmit} className="space-y-6" data-testid="form-contact">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </Label>
                    <Input
                      type="text"
                      id="firstName"
                      value={contactForm.firstName}
                      onChange={(e) => handleContactChange("firstName", e.target.value)}
                      required
                      className="w-full"
                      placeholder="John"
                      data-testid="input-first-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </Label>
                    <Input
                      type="text"
                      id="lastName"
                      value={contactForm.lastName}
                      onChange={(e) => handleContactChange("lastName", e.target.value)}
                      required
                      className="w-full"
                      placeholder="Doe"
                      data-testid="input-last-name"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </Label>
                  <Input
                    type="email"
                    id="email"
                    value={contactForm.email}
                    onChange={(e) => handleContactChange("email", e.target.value)}
                    required
                    className="w-full"
                    placeholder="john@example.com"
                    data-testid="input-contact-email"
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone
                  </Label>
                  <Input
                    type="tel"
                    id="phone"
                    value={contactForm.phone}
                    onChange={(e) => handleContactChange("phone", e.target.value)}
                    className="w-full"
                    placeholder="(512) 555-0123"
                    data-testid="input-contact-phone"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="eventDate" className="block text-sm font-medium text-gray-700 mb-2">
                      Event Date
                    </Label>
                    <Input
                      type="date"
                      id="eventDate"
                      value={contactForm.eventDate}
                      onChange={(e) => handleContactChange("eventDate", e.target.value)}
                      className="w-full"
                      data-testid="input-contact-event-date"
                    />
                  </div>
                  <div>
                    <Label htmlFor="eventType" className="block text-sm font-medium text-gray-700 mb-2">
                      Event Type
                    </Label>
                    <Select value={contactForm.eventType} onValueChange={(value) => handleContactChange("eventType", value)}>
                      <SelectTrigger className="w-full" data-testid="select-event-type">
                        <SelectValue placeholder="Select event type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="wedding" data-testid="option-wedding">Wedding</SelectItem>
                        <SelectItem value="corporate" data-testid="option-corporate">Corporate Event</SelectItem>
                        <SelectItem value="birthday" data-testid="option-birthday">Birthday Party</SelectItem>
                        <SelectItem value="anniversary" data-testid="option-anniversary">Anniversary</SelectItem>
                        <SelectItem value="other" data-testid="option-other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="guestCount" className="block text-sm font-medium text-gray-700 mb-2">
                    Expected Guest Count
                  </Label>
                  <Input
                    type="number"
                    id="guestCount"
                    value={contactForm.guestCount}
                    onChange={(e) => handleContactChange("guestCount", e.target.value)}
                    min="1"
                    className="w-full"
                    placeholder="50"
                    data-testid="input-contact-guest-count"
                  />
                </div>
                
                <div>
                  <Label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    value={contactForm.message}
                    onChange={(e) => handleContactChange("message", e.target.value)}
                    rows={5}
                    required
                    className="w-full resize-none"
                    placeholder="Tell us about your event vision, specific rental needs, or any questions you have..."
                    data-testid="textarea-message"
                  />
                </div>
                
                <Button
                  type="submit"
                  className="w-full bg-forest-dark text-white py-3 px-6 rounded-lg font-semibold hover:bg-forest-accent transition-colors duration-300"
                  data-testid="button-send-message"
                >
                  Send Message
                </Button>
              </form>
              
              {/* Quick Contact Options */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-center text-gray-600 mb-4" data-testid="text-prefer-call">
                  Prefer to call or text?
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`tel:${BUSINESS_INFO.phone.replace(/\D/g, '')}`}
                    className="flex-1 bg-forest-light text-white text-center py-3 px-4 rounded-lg font-medium hover:bg-forest-dark transition-colors duration-200"
                    data-testid="button-call-now"
                  >
                    <Phone className="inline h-4 w-4 mr-2" />
                    Call Now
                  </a>
                  <a
                    href={`sms:${BUSINESS_INFO.phone.replace(/\D/g, '')}`}
                    className="flex-1 border-2 border-forest-light text-forest-dark text-center py-3 px-4 rounded-lg font-medium hover:bg-forest-light hover:text-white transition-colors duration-200"
                    data-testid="button-text-us"
                  >
                    <Mail className="inline h-4 w-4 mr-2" />
                    Text Us
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
