
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Michael Johnson',
      role: 'Professional Trader',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      content: 'The ForexCRM platform has completely transformed my trading experience. The execution speed is exceptional, and the analytical tools give me the edge I need in volatile markets.',
      rating: 5
    },
    {
      name: 'Sarah Williams',
      role: 'Institutional Investor',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      content: 'As someone managing significant investments, I appreciate the platform\'s reliability and the responsive customer service. The multi-level risk management tools are particularly valuable.',
      rating: 5
    },
    {
      name: 'David Chen',
      role: 'Algorithmic Trader',
      image: 'https://randomuser.me/api/portraits/men/67.jpg',
      content: 'The API integration capabilities and the ability to deploy custom trading algorithms make ForexCRM stand out from other platforms I\'ve used. Highly recommended for serious traders.',
      rating: 4
    },
    {
      name: 'Emma Rodriguez',
      role: 'Day Trader',
      image: 'https://randomuser.me/api/portraits/women/28.jpg',
      content: 'The intuitive interface combined with advanced charting capabilities has significantly improved my day trading results. The mobile app is equally powerful and syncs perfectly.',
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 2 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 2 ? 0 : prevIndex + 1
    );
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Traders Say</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Join thousands of satisfied traders who have chosen ForexCRM for their trading journey.
          </p>
        </div>
        
        <div className="relative">
          {/* Navigation Buttons */}
          <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-4 z-10 hidden md:block">
            <button 
              onClick={handlePrev}
              className="bg-card rounded-full p-2 shadow-md hover:bg-muted transition-colors border border-border"
            >
              <ChevronLeft className="h-6 w-6 text-primary" />
            </button>
          </div>
          
          <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-4 z-10 hidden md:block">
            <button 
              onClick={handleNext}
              className="bg-card rounded-full p-2 shadow-md hover:bg-muted transition-colors border border-border"
            >
              <ChevronRight className="h-6 w-6 text-primary" />
            </button>
          </div>
          
          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.slice(currentIndex, currentIndex + 2).map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-card rounded-xl p-8 shadow-sm card-hover border border-border"
              >
                <div className="flex items-center mb-6">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-16 h-16 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-muted-foreground text-sm">{testimonial.role}</p>
                    <div className="flex mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          fill={i < testimonial.rating ? "#FFD700" : "none"} 
                          stroke={i < testimonial.rating ? "#FFD700" : "#CBD5E0"} 
                          className="h-4 w-4"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-foreground italic">&ldquo;{testimonial.content}&rdquo;</p>
              </div>
            ))}
          </div>
          
          {/* Mobile Navigation */}
          <div className="flex justify-center mt-8 space-x-4 md:hidden">
            <button 
              onClick={handlePrev}
              className="bg-card rounded-full p-2 shadow-md hover:bg-muted transition-colors border border-border"
            >
              <ChevronLeft className="h-5 w-5 text-primary" />
            </button>
            <button 
              onClick={handleNext}
              className="bg-card rounded-full p-2 shadow-md hover:bg-muted transition-colors border border-border"
            >
              <ChevronRight className="h-5 w-5 text-primary" />
            </button>
          </div>
          
          {/* Indicators */}
          <div className="flex justify-center mt-8">
            {testimonials.slice(0, testimonials.length - 1).map((_, index) => (
              <button 
                key={index} 
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full mx-1 transition-colors ${
                  index === currentIndex ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
