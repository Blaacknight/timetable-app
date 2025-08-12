// server/timetableData.js

const courses = [
  {
    "code": "TSDA",
    "name": "Time Series Data Analytics",
    "faculty": "Prof. Vrijendra Singh",
    "schedule": [
      { "day": "TUE", "time": "04:30 PM-05:30 PM", "location": "CC3-5207" },
      { "day": "FRI", "time": "02:30 PM-04:30 PM", "location": "CC3-5106" }
    ]
  },
  {
    "code": "VR",
    "name": "Visual Recognition",
    "faculty": "Dr. Shivaram Dubey, Dr. Satish Kumar Singh",
    "schedule": [
      { "day": "TUE", "time": "08:50 AM-10:50 AM", "location": "CC3-5206" },
      { "day": "FRI", "time": "09:50 AM-10:50 AM", "location": "5206" }
    ]
  },
  {
    "code": "VIR",
    "name": "Virtual Reality",
    "faculty": "Prof. Anupam Agarwal",
    "schedule": [
      { "day": "MON", "time": "11:00 AM-01:00 PM", "location": "CC3-5242" },
      { "day": "MON", "time": "02:30 PM-04:30 PM", "location": "5207" },
      { "day": "WED", "time": "09:50 AM-10:50 AM", "location": "5207" }
    ]
  },
  {
    "code": "CSDF",
    "name": "Cyber Security and Digital Forensics",
    "faculty": "Dr. Abhishek Vaish",
    "schedule": [
      { "day": "TUE", "time": "04:30 PM-05:30 PM", "location": "CC3-5255" },
      { "day": "FRI", "time": "02:30 PM-04:30 PM", "location": "CC3-5107" }
    ]
  },
  {
    "code": "BDA",
    "name": "Big Data Analytics",
    "faculty": "Dr. Sonali Agarwal",
    "schedule": [
      { "day": "MON", "time": "08:50 AM-10:50 AM", "location": "CC3-5206" },
      { "day": "THU", "time": "09:50 AM-10:50 AM", "location": "5207" }
    ]
  },
  {
    "code": "PDC",
    "name": "Parallel and Distributed Computing",
    "faculty": "Dr. Anshu S Anand",
    "schedule": [
      { "day": "TUE", "time": "08:50 AM-10:50 AM", "location": "CC3-5255" },
      { "day": "THU", "time": "11:00 AM-01:00 PM", "location": "CC3-5242" },
      { "day": "FRI", "time": "09:50 AM-10:50 AM", "location": "5255" }
    ]
  },
  {
    "code": "OP",
    "name": "Optimization",
    "faculty": "Prof. Shekhar Verma",
    "schedule": [
      { "day": "MON", "time": "11:00 AM-01:00 PM", "location": "CC3-5119" },
      { "day": "MON", "time": "02:30 PM-04:30 PM", "location": "4205" },
      { "day": "WED", "time": "09:50 AM-10:50 AM", "location": "4205" }
    ]
  },
  {
    "code": "ESIOT",
    "name": "Embedded Systems and IoT",
    "faculty": "Dr. Bibhas Goshal",
    "schedule": [
      { "day": "MON", "time": "08:50 AM-10:50 AM", "location": "CC3-5255" },
      { "day": "MON", "time": "02:30 PM-04:30 PM", "location": "CC3-5404" },
      { "day": "THU", "time": "09:50 AM-10:50 AM", "location": "5107" }
    ]
  },
  {
    "code": "DMMSN",
    "name": "Data Management in Mobile and Sensor Network",
    "faculty": "Dr. Manish Kumar, Dr. Nabajyoti Mazumdar",
    "schedule": [
      { "day": "MON", "time": "04:30 PM-06:30 PM", "location": "5255" },
      { "day": "FRI", "time": "04:30 PM-05:30 PM", "location": "CC2-4105" }
    ]
  },
  {
    "code": "CPSS",
    "name": "Cyber Physical System Security",
    "faculty": "Dc S. Venkatesan",
    "schedule": [
      { "day": "TUE", "time": "08:50 AM-10:50 AM", "location": "CC3-5404" },
      { "day": "MON", "time": "02:30 PM-04:30 PM", "location": "CC2-4105" },
      { "day": "WED", "time": "09:50 AM-10:50 AM", "location": "CC2-4105" }
    ]
  },
  {
    "code": "ADA",
    "name": "Advance Data Analytics",
    "faculty": "Dr. B S Sanjeev",
    "schedule": [
      { "day": "MON", "time": "11:00 AM-01:00 PM", "location": "CC2-4105" },
      { "day": "THU", "time": "08:50 AM-09:50 AM", "location": "CC2-4105" }
    ]
  },
  {
    "code": "B",
    "name": "Bioinformatics",
    "faculty": "Dr. Amaresh K Sahoo",
    "schedule": [
      { "day": "MON", "time": "11:00 AM-01:00 PM", "location": "CC2-4205" },
      { "day": "THU", "time": "08:50 AM-09:50 AM", "location": "CC2-4205" }
    ]
  },
  {
    "code": "FG",
    "name": "Fractal Geometry",
    "faculty": "Dr. Saurabh Verma",
    "schedule": [
        { "day": "MON", "time": "11:00 AM-01:00 PM", "location": "CC2-4122" },
        { "day": "THU", "time": "08:50 AM-09:50 AM", "location": "CC2-4122" }
    ]
  },
  {
    "code": "SCTBM",
    "name": "Soft computing tools for Biomedical Engineering",
    "faculty": "Dr. Ashutosh Mishra",
    "schedule": [
      { "day": "MON", "time": "11:00 AM-01:00 PM", "location": "CC3-5207" },
      { "day": "THU", "time": "08:50 AM-09:50 AM", "location": "CC3-5207" }
    ]
  },
  {
    "code": "TOM",
    "name": "Topological Quantum Materials",
    "faculty": "Dr. Pramod Kumar, Dr. Upendra Kumar",
    "schedule": [
      { "day": "THU", "time": "02:30 PM-04:30 PM", "location": "CC2-4105" },
      { "day": "FRI", "time": "08:50 AM-09:50 AM", "location": "CC2-4105" }
    ]
  },
  {
    "code": "BMEM",
    "name": "Bio-MEMS",
    "faculty": "Dr. Amit Prabhakar",
    "schedule": [
      { "day": "THU", "time": "02:30 PM-04:30 PM", "location": "CC2-4122" },
      { "day": "FRI", "time": "08:50 AM-09:50 AM", "location": "CC2-4122" }
    ]
  },
  {
    "code": "NM",
    "name": "Numerical methods",
    "faculty": "Dr. Ratan K. Saha",
    "schedule": [
      { "day": "THU", "time": "02:30 PM-04:30 PM", "location": "CC2-4205" },
      { "day": "FRI", "time": "08:50 AM-09:50 AM", "location": "CC2-4205" }
    ]
  },
  {
    "code": "FR",
    "name": "Foundations of Robotics",
    "faculty": "Prof. G C Nandi, Dr. Surya Prakash",
    "schedule": [
      { "day": "MON", "time": "11:00 AM-01:00 PM", "location": "CC1-2205" },
      { "day": "MON", "time": "04:30 PM-06:30 PM", "location": "CC1-2205" },
      { "day": "FRI", "time": "04:30 PM-05:30 PM", "location": "CC1-2205" }
    ]
  },
  {
    "code": "STQM",
    "name": "Software Testing and Quality Management",
    "faculty": "Dr. Gaurav Srivastava",
    "schedule": [
      { "day": "MON", "time": "04:30 PM-06:30 PM", "location": "LT-3113" },
      { "day": "THU", "time": "11:00 AM-01:00 PM", "location": "CC3-5404" },
      { "day": "FRI", "time": "04:30 PM-05:30 PM", "location": "LT-3113" }
    ]
  },
  {
    "code": "TD",
    "name": "Training and Development",
    "faculty": "Dr. Anurika Vaish",
    "schedule": [
      { "day": "MON", "time": "07:00 PM-08:00 PM", "location": "LT-3222" },
      { "day": "WED", "time": "01:00 PM-02:00 PM", "location": "LT-3222" },
      { "day": "FRI", "time": "11:00 AM-12:00 PM", "location": "LT-3222" }
    ]
  },
  {
    "code": "SCM",
    "name": "Supply Chain Management",
    "faculty": "Dr. Shashi Kant Rai",
    "schedule": [
      { "day": "MON", "time": "01:00 PM-02:00 PM", "location": "LT-3222" },
      { "day": "WED", "time": "03:00 PM-04:00 PM", "location": "LT-3222" },
      { "day": "THU", "time": "05:00 PM-07:00 PM", "location": "LT-3222" }
    ]
  },
  {
    "code": "PM",
    "name": "Project Management",
    "faculty": "Dr. Vineet Tiwari",
    "schedule": [
      { "day": "TUE", "time": "11:00 AM-12:00 PM", "location": "LT-3222" },
      { "day": "THU", "time": "01:00 PM-02:00 PM", "location": "LT-3222" },
      { "day": "FRI", "time": "08:50 AM-09:50 AM", "location": "LT-3222" }
    ]
  },
  {
    "code": "FT",
    "name": "Financial Technology",
    "faculty": "Dr. Sudipta Das",
    "schedule": [
      { "day": "TUE", "time": "11:00 AM-12:00 PM", "location": "LT-3222" },
      { "day": "WED", "time": "08:50 AM-09:50 AM", "location": "LT-3222" },
      { "day": "THU", "time": "07:00 PM-08:00 PM", "location": "LT-3222" }
    ]
  },
  {
    "code": "DM",
    "name": "Digital Marketing",
    "faculty": "Dr. Saurabh Mishra",
    "schedule": [
      { "day": "TUE", "time": "01:00 PM-02:00 PM", "location": "LT-3222" },
      { "day": "WED", "time": "07:00 PM-08:00 PM", "location": "LT-3222" },
      { "day": "FRI", "time": "01:00 PM-02:00 PM", "location": "LT-3222" }
    ]
  },
  {
    "code": "MS2504",
    "name": "Innovation Management",
    "faculty": "N/A",
    "schedule": [
      { "day": "TUE", "time": "02:30 PM-04:30 PM", "location": "CC3-5106" },
      { "day": "WED", "time": "02:30 PM-04:30 PM", "location": "CC3-5106" }
    ]
  },
  {
    "code": "M52509",
    "name": "Start-up Economics",
    "faculty": "N/A",
    "schedule": [
      { "day": "TUE", "time": "02:30 PM-04:30 PM", "location": "CC3-5107" },
      { "day": "WED", "time": "02:30 PM-04:30 PM", "location": "CC3-5107" }
    ]
  },
  {
    "code": "CS2504",
    "name": "Assessment of happiness",
    "faculty": "N/A",
    "schedule": [
      { "day": "TUE", "time": "02:30 PM-04:30 PM", "location": "CC3-5155" },
      { "day": "WED", "time": "02:30 PM-04:30 PM", "location": "CC3-5155" }
    ]
  },
  {
    "code": "HIC",
    "name": "History of Indian Civilizations",
    "faculty": "N/A",
    "schedule": [
      { "day": "SAT", "time": "11:00 AM-01:00 PM", "location": "CC3-5106" }
    ]
  },
  {
    "code": "KA",
    "name": "Kautilya's Arthashastra",
    "faculty": "N/A",
    "schedule": [
      { "day": "SAT", "time": "11:00 AM-01:00 PM", "location": "CC3-5107" }
    ]
  },
  {
    "code": "VM",
    "name": "Vedic Mathematics",
    "faculty": "N/A",
    "schedule": [
      { "day": "SAT", "time": "11:00 AM-01:00 PM", "location": "CC3-5154" }
    ]
  },
  {
    "code": "PG",
    "name": "Panini's Grammar",
    "faculty": "N/A",
    "schedule": [
      { "day": "SAT", "time": "11:00 AM-01:00 PM", "location": "CC3-5155" }
    ]
  }
];

module.exports = courses;