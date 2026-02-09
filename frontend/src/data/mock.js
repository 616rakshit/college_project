// Mock data for Fit for Fitness gym website

export const SITE_DATA = {
  hero: {
    title: "TRANSFORM YOUR BODY",
    subtitle: "ELEVATE YOUR MIND",
    description: "Join the ultimate fitness community where champions are made",
    cta: "START YOUR JOURNEY",
    image: "https://images.unsplash.com/photo-1637666067348-7303e7007363"
  },
  
  whyChooseUs: [
    {
      id: 1,
      title: "STATE-OF-THE-ART EQUIPMENT",
      description: "Premium machines and free weights for optimal training"
    },
    {
      id: 2,
      title: "EXPERT TRAINERS",
      description: "Certified professionals dedicated to your success"
    },
    {
      id: 3,
      title: "FLEXIBLE SCHEDULES",
      description: "24/7 access to match your lifestyle"
    },
    {
      id: 4,
      title: "COMMUNITY DRIVEN",
      description: "Join a supportive network of fitness enthusiasts"
    }
  ],

  membershipPlans: [
    {
      id: 1,
      name: "MONTHLY",
      price: "₹2,999",
      duration: "per month",
      features: [
        "Full gym access",
        "Group classes included",
        "Locker facility",
        "Shower access",
        "Free fitness assessment"
      ],
      popular: false
    },
    {
      id: 2,
      name: "QUARTERLY",
      price: "₹7,999",
      duration: "3 months",
      features: [
        "Everything in Monthly",
        "1 personal training session",
        "Nutrition guidance",
        "Progress tracking",
        "Guest pass (2 visits)"
      ],
      popular: true
    },
    {
      id: 3,
      name: "YEARLY",
      price: "₹24,999",
      duration: "12 months",
      features: [
        "Everything in Quarterly",
        "4 personal training sessions",
        "Customized meal plan",
        "Priority class booking",
        "Unlimited guest passes",
        "Free merchandise"
      ],
      popular: false
    }
  ],

  trainers: [
    {
      id: 1,
      name: "ALEX RODRIGUEZ",
      specialization: "Strength & Conditioning",
      experience: "8 Years Experience",
      image: "https://images.unsplash.com/photo-1704223523169-52feeed90365",
      bio: "Former athlete specializing in powerlifting and functional training"
    },
    {
      id: 2,
      name: "SARAH MITCHELL",
      specialization: "HIIT & Cardio Expert",
      experience: "6 Years Experience",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b",
      bio: "Marathon runner and certified group fitness instructor"
    },
    {
      id: 3,
      name: "MARCUS JOHNSON",
      specialization: "Bodybuilding & Nutrition",
      experience: "10 Years Experience",
      image: "https://images.unsplash.com/photo-1584466977773-e625c37cdd50",
      bio: "Professional bodybuilder and certified nutritionist"
    },
    {
      id: 4,
      name: "PRIYA SHARMA",
      specialization: "Yoga & Flexibility",
      experience: "7 Years Experience",
      image: "https://images.pexels.com/photos/4854267/pexels-photo-4854267.jpeg",
      bio: "Certified yoga instructor specializing in mobility and recovery"
    }
  ],

  timetable: [
    {
      day: "Monday",
      classes: [
        { time: "06:00 AM", name: "Morning Cardio Blast", trainer: "Sarah Mitchell" },
        { time: "09:00 AM", name: "Strength Training", trainer: "Alex Rodriguez" },
        { time: "05:00 PM", name: "HIIT Power Hour", trainer: "Sarah Mitchell" },
        { time: "07:00 PM", name: "Yoga Flow", trainer: "Priya Sharma" }
      ]
    },
    {
      day: "Tuesday",
      classes: [
        { time: "06:00 AM", name: "Yoga Sunrise", trainer: "Priya Sharma" },
        { time: "10:00 AM", name: "Bodybuilding Basics", trainer: "Marcus Johnson" },
        { time: "06:00 PM", name: "Functional Training", trainer: "Alex Rodriguez" },
        { time: "07:30 PM", name: "Core & Conditioning", trainer: "Sarah Mitchell" }
      ]
    },
    {
      day: "Wednesday",
      classes: [
        { time: "06:00 AM", name: "Cardio & Abs", trainer: "Sarah Mitchell" },
        { time: "09:00 AM", name: "Powerlifting", trainer: "Alex Rodriguez" },
        { time: "05:00 PM", name: "HIIT Circuit", trainer: "Sarah Mitchell" },
        { time: "07:00 PM", name: "Stretch & Recovery", trainer: "Priya Sharma" }
      ]
    },
    {
      day: "Thursday",
      classes: [
        { time: "06:00 AM", name: "Morning Yoga", trainer: "Priya Sharma" },
        { time: "10:00 AM", name: "Mass Building", trainer: "Marcus Johnson" },
        { time: "06:00 PM", name: "Athletic Performance", trainer: "Alex Rodriguez" },
        { time: "07:30 PM", name: "Cardio Burn", trainer: "Sarah Mitchell" }
      ]
    },
    {
      day: "Friday",
      classes: [
        { time: "06:00 AM", name: "HIIT Express", trainer: "Sarah Mitchell" },
        { time: "09:00 AM", name: "Strength & Power", trainer: "Alex Rodriguez" },
        { time: "05:00 PM", name: "Bodybuilding Workshop", trainer: "Marcus Johnson" },
        { time: "07:00 PM", name: "Yoga & Meditation", trainer: "Priya Sharma" }
      ]
    },
    {
      day: "Saturday",
      classes: [
        { time: "08:00 AM", name: "Weekend Warrior", trainer: "Alex Rodriguez" },
        { time: "10:00 AM", name: "Group Cardio", trainer: "Sarah Mitchell" },
        { time: "12:00 PM", name: "Yoga Intensive", trainer: "Priya Sharma" },
        { time: "04:00 PM", name: "Body Sculpting", trainer: "Marcus Johnson" }
      ]
    },
    {
      day: "Sunday",
      classes: [
        { time: "08:00 AM", name: "Yoga Restore", trainer: "Priya Sharma" },
        { time: "10:00 AM", name: "Full Body Workout", trainer: "Alex Rodriguez" },
        { time: "12:00 PM", name: "Active Recovery", trainer: "Sarah Mitchell" }
      ]
    }
  ],

  gallery: [
    { id: 1, image: "https://images.unsplash.com/photo-1571388072750-31a921b3d900", alt: "Cardio Training" },
    { id: 2, image: "https://images.unsplash.com/photo-1644177982918-7c4474652dc0", alt: "Cycling Studio" },
    { id: 3, image: "https://images.unsplash.com/photo-1590240092079-a7f1957bb6eb", alt: "Weight Training" },
    { id: 4, image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f", alt: "Spin Bikes" },
    { id: 5, image: "https://images.unsplash.com/photo-1578874691223-64558a3ca096", alt: "Treadmill Zone" },
    { id: 6, image: "https://images.unsplash.com/photo-1766287453739-c3ffc3f37d05", alt: "Strength Training" },
    { id: 7, image: "https://images.unsplash.com/photo-1623428455276-c5243d302dbe", alt: "Kettlebell Workout" },
    { id: 8, image: "https://images.unsplash.com/photo-1620188500179-32ac33c60848", alt: "Barbell Training" },
    { id: 9, image: "https://images.pexels.com/photos/7697834/pexels-photo-7697834.jpeg", alt: "Group Training" },
    { id: 10, image: "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg", alt: "Modern Equipment" }
  ],

  about: {
    mission: "At Fit for Fitness, we believe fitness is not just about physical transformation—it's about building confidence, discipline, and a lifestyle that lasts. Founded with a passion for helping people achieve their best selves, we've created a space where everyone from beginners to athletes can thrive.",
    vision: "To become the leading fitness destination that empowers individuals to unlock their full potential through world-class facilities, expert guidance, and an inclusive community.",
    facilities: [
      "5000+ sq ft training area",
      "Latest cardio equipment",
      "Olympic weightlifting zone",
      "Dedicated yoga studio",
      "Steam & sauna facilities",
      "Nutrition consultation room",
      "Recovery & massage zone",
      "Spacious locker rooms"
    ]
  },

  contact: {
    address: "123 Fitness Street, Downtown District, City 400001",
    phone: "+91 98765 43210",
    email: "info@fitforfitness.com",
    hours: "24/7 Access • Open Every Day",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841396435374!2d-73.98784368459395!3d40.748441779328135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
  },

  testimonials: [
    {
      id: 1,
      name: "Rahul Verma",
      text: "Lost 15kg in 4 months! The trainers are amazing and the community is so supportive.",
      rating: 5
    },
    {
      id: 2,
      name: "Anjali Desai",
      text: "Best gym I've ever joined. Clean facilities, great equipment, and flexible hours.",
      rating: 5
    },
    {
      id: 3,
      name: "Vikram Singh",
      text: "The personal training sessions transformed my approach to fitness. Highly recommend!",
      rating: 5
    }
  ]
};
