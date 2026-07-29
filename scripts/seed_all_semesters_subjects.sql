-- Comprehensive SQL Seed Script for Semesters 1 to 8 across all branches (CSE, IT, ECE, EEE, MECH, CIVIL)

INSERT INTO public.subjects (name, code, semester, branch_id)
SELECT sub.name, sub.code, sub.semester, b.id
FROM (
  VALUES
    -- ==================== SEMESTER 1 (All Branches) ====================
    ('Engineering Mathematics - I', 'BS101', 1, 'CSE'),
    ('Engineering Physics', 'BS102', 1, 'CSE'),
    ('Problem Solving & C Programming', 'CS101', 1, 'CSE'),
    ('Basic Electrical Engineering', 'EE101', 1, 'CSE'),

    ('Engineering Mathematics - I', 'BS101', 1, 'IT'),
    ('Engineering Physics', 'BS102', 1, 'IT'),
    ('Problem Solving & C Programming', 'CS101', 1, 'IT'),
    ('Basic Electrical Engineering', 'EE101', 1, 'IT'),

    ('Engineering Mathematics - I', 'BS101', 1, 'ECE'),
    ('Engineering Physics', 'BS102', 1, 'ECE'),
    ('Problem Solving & C Programming', 'CS101', 1, 'ECE'),
    ('Basic Electronics Engineering', 'EC101', 1, 'ECE'),

    ('Engineering Mathematics - I', 'BS101', 1, 'EEE'),
    ('Engineering Physics', 'BS102', 1, 'EEE'),
    ('Problem Solving & C Programming', 'CS101', 1, 'EEE'),
    ('Basic Electrical Engineering', 'EE101', 1, 'EEE'),

    ('Engineering Mathematics - I', 'BS101', 1, 'MECH'),
    ('Engineering Physics', 'BS102', 1, 'MECH'),
    ('Problem Solving & C Programming', 'CS101', 1, 'MECH'),
    ('Engineering Graphics & Workshop', 'ME101', 1, 'MECH'),

    ('Engineering Mathematics - I', 'BS101', 1, 'CIVIL'),
    ('Engineering Physics', 'BS102', 1, 'CIVIL'),
    ('Problem Solving & C Programming', 'CS101', 1, 'CIVIL'),
    ('Engineering Mechanics', 'CE101', 1, 'CIVIL'),

    -- ==================== SEMESTER 2 (All Branches) ====================
    ('Engineering Mathematics - II', 'BS201', 2, 'CSE'),
    ('Engineering Chemistry', 'BS202', 2, 'CSE'),
    ('Data Structures & Algorithms', 'CS201', 2, 'CSE'),
    ('Digital Logic Design', 'CS202', 2, 'CSE'),

    ('Engineering Mathematics - II', 'BS201', 2, 'IT'),
    ('Engineering Chemistry', 'BS202', 2, 'IT'),
    ('Data Structures & Algorithms', 'CS201', 2, 'IT'),
    ('Digital Logic Design', 'CS202', 2, 'IT'),

    ('Engineering Mathematics - II', 'BS201', 2, 'ECE'),
    ('Engineering Chemistry', 'BS202', 2, 'ECE'),
    ('Electronic Devices & Circuits', 'EC201', 2, 'ECE'),
    ('Network Theory', 'EC202', 2, 'ECE'),

    ('Engineering Mathematics - II', 'BS201', 2, 'EEE'),
    ('Engineering Chemistry', 'BS202', 2, 'EEE'),
    ('Electrical Circuit Analysis', 'EE201', 2, 'EEE'),
    ('Electronic Circuits', 'EE202', 2, 'EEE'),

    ('Engineering Mathematics - II', 'BS201', 2, 'MECH'),
    ('Engineering Chemistry', 'BS202', 2, 'MECH'),
    ('Engineering Thermodynamics', 'ME201', 2, 'MECH'),
    ('Strength of Materials - I', 'ME202', 2, 'MECH'),

    ('Engineering Mathematics - II', 'BS201', 2, 'CIVIL'),
    ('Engineering Chemistry', 'BS202', 2, 'CIVIL'),
    ('Surveying & Geomatics', 'CE201', 2, 'CIVIL'),
    ('Strength of Materials - I', 'CE202', 2, 'CIVIL'),

    -- ==================== SEMESTER 3 ====================
    ('Discrete Mathematics', 'CS301', 3, 'CSE'),
    ('Computer Organization & Architecture', 'CS302', 3, 'CSE'),
    ('Object Oriented Programming in Java', 'CS303', 3, 'CSE'),
    ('Database Management Systems', 'CS304', 3, 'CSE'),

    ('Discrete Mathematics', 'IT301', 3, 'IT'),
    ('Computer Organization & Architecture', 'IT302', 3, 'IT'),
    ('Object Oriented Programming in Java', 'IT303', 3, 'IT'),
    ('Database Systems & SQL', 'IT304', 3, 'IT'),

    ('Signals & Systems', 'EC301', 3, 'ECE'),
    ('Analog Communication', 'EC302', 3, 'ECE'),
    ('Electromagnetic Fields', 'EC303', 3, 'ECE'),
    ('Digital Electronics', 'EC304', 3, 'ECE'),

    ('DC Machines & Transformers', 'EE301', 3, 'EEE'),
    ('Electromagnetic Fields', 'EE302', 3, 'EEE'),
    ('Analog Electronics', 'EE303', 3, 'EEE'),
    ('Power Systems - I', 'EE304', 3, 'EEE'),

    ('Mechanics of Solids', 'ME301', 3, 'MECH'),
    ('Material Science & Metallurgy', 'ME302', 3, 'MECH'),
    ('Kinematics of Machinery', 'ME303', 3, 'MECH'),
    ('Manufacturing Technology - I', 'ME304', 3, 'MECH'),

    ('Strength of Materials - II', 'CE301', 3, 'CIVIL'),
    ('Fluid Mechanics', 'CE302', 3, 'CIVIL'),
    ('Building Materials & Construction', 'CE303', 3, 'CIVIL'),
    ('Concrete Technology', 'CE304', 3, 'CIVIL'),

    -- ==================== SEMESTER 4 ====================
    ('Design & Analysis of Algorithms', 'CS401', 4, 'CSE'),
    ('Operating Systems', 'CS402', 4, 'CSE'),
    ('Software Engineering', 'CS403', 4, 'CSE'),
    ('Formal Languages & Automata', 'CS404', 4, 'CSE'),

    ('Design & Analysis of Algorithms', 'IT401', 4, 'IT'),
    ('Operating Systems', 'IT402', 4, 'IT'),
    ('Web Technologies', 'IT403', 4, 'IT'),
    ('Software Engineering', 'IT404', 4, 'IT'),

    ('Microprocessors & Microcontrollers', 'EC401', 4, 'ECE'),
    ('Linear Integrated Circuits', 'EC402', 4, 'ECE'),
    ('Digital Signal Processing', 'EC403', 4, 'ECE'),
    ('Control Systems', 'EC404', 4, 'ECE'),

    ('AC Machines', 'EE401', 4, 'EEE'),
    ('Control Systems Engineering', 'EE402', 4, 'EEE'),
    ('Power Electronics', 'EE403', 4, 'EEE'),
    ('Electrical Measurements', 'EE404', 4, 'EEE'),

    ('Applied Thermodynamics', 'ME401', 4, 'MECH'),
    ('Fluid Mechanics & Hydraulic Machinery', 'ME402', 4, 'MECH'),
    ('Dynamics of Machinery', 'ME403', 4, 'MECH'),
    ('Manufacturing Technology - II', 'ME404', 4, 'MECH'),

    ('Structural Analysis - I', 'CE401', 4, 'CIVIL'),
    ('Hydraulics & Hydraulic Machines', 'CE402', 4, 'CIVIL'),
    ('Geotechnical Engineering - I', 'CE403', 4, 'CIVIL'),
    ('Engineering Geology', 'CE404', 4, 'CIVIL'),

    -- ==================== SEMESTER 5 ====================
    ('Computer Networks', 'CS501', 5, 'CSE'),
    ('Compiler Design', 'CS502', 5, 'CSE'),
    ('Artificial Intelligence', 'CS503', 5, 'CSE'),
    ('Cloud Computing', 'CS504', 5, 'CSE'),

    ('Computer Networks & Security', 'IT501', 5, 'IT'),
    ('Object Oriented Analysis & Design', 'IT502', 5, 'IT'),
    ('Data Warehousing & Data Mining', 'IT503', 5, 'IT'),
    ('Information Security', 'IT504', 5, 'IT'),

    ('Digital Communication Systems', 'EC501', 5, 'ECE'),
    ('VLSI Design Fundamentals', 'EC502', 5, 'ECE'),
    ('Antennas & Wave Propagation', 'EC503', 5, 'ECE'),
    ('Embedded Systems', 'EC504', 5, 'ECE'),

    ('Electrical Power Systems - II', 'EE501', 5, 'EEE'),
    ('Microcontrollers & Applications', 'EE502', 5, 'EEE'),
    ('Linear & Digital Integrated Circuits', 'EE503', 5, 'EEE'),
    ('Power System Analysis', 'EE504', 5, 'EEE'),

    ('Design of Machine Members - I', 'ME501', 5, 'MECH'),
    ('Heat Transfer', 'ME502', 5, 'MECH'),
    ('Thermal Engineering', 'ME503', 5, 'MECH'),
    ('Industrial Engineering', 'ME504', 5, 'MECH'),

    ('Structural Analysis - II', 'CE501', 5, 'CIVIL'),
    ('Design of Reinforced Concrete Structures', 'CE502', 5, 'CIVIL'),
    ('Environmental Engineering - I', 'CE503', 5, 'CIVIL'),
    ('Transportation Engineering - I', 'CE504', 5, 'CIVIL'),

    -- ==================== SEMESTER 6 ====================
    ('Machine Learning', 'CS601', 6, 'CSE'),
    ('Cryptography & Network Security', 'CS602', 6, 'CSE'),
    ('Distributed Systems', 'CS603', 6, 'CSE'),
    ('Full Stack Web Development', 'CS604', 6, 'CSE'),

    ('Machine Learning & Analytics', 'IT601', 6, 'IT'),
    ('Cloud Infrastructure & DevOps', 'IT602', 6, 'IT'),
    ('Mobile Application Development', 'IT603', 6, 'IT'),
    ('Cyber Security & Forensics', 'IT604', 6, 'IT'),

    ('VLSI System Design', 'EC601', 6, 'ECE'),
    ('Wireless & Mobile Communications', 'EC602', 6, 'ECE'),
    ('Microwave Engineering', 'EC603', 6, 'ECE'),
    ('Optical Communications', 'EC604', 6, 'ECE'),

    ('Power System Protection', 'EE601', 6, 'EEE'),
    ('Electric Drives & Control', 'EE602', 6, 'EEE'),
    ('Renewable Energy Sources', 'EE603', 6, 'EEE'),
    ('Microgrid & Smart Grid', 'EE604', 6, 'EEE'),

    ('Heat & Mass Transfer', 'ME601', 6, 'MECH'),
    ('CAD/CAM & Automation', 'ME602', 6, 'MECH'),
    ('Design of Machine Elements - II', 'ME603', 6, 'MECH'),
    ('Operations Research', 'ME604', 6, 'MECH'),

    ('Design of Steel Structures', 'CE601', 6, 'CIVIL'),
    ('Geotechnical Engineering - II', 'CE602', 6, 'CIVIL'),
    ('Environmental Engineering - II', 'CE603', 6, 'CIVIL'),
    ('Highway & Railway Engineering', 'CE604', 6, 'CIVIL'),

    -- ==================== SEMESTER 7 ====================
    ('Deep Learning & Neural Networks', 'CS701', 7, 'CSE'),
    ('Big Data Analytics', 'CS702', 7, 'CSE'),
    ('Blockchain Technology', 'CS703', 7, 'CSE'),
    ('Natural Language Processing', 'CS704', 7, 'CSE'),

    ('Deep Learning Fundamentals', 'IT701', 7, 'IT'),
    ('Big Data Infrastructure', 'IT702', 7, 'IT'),
    ('Information Retrieval Systems', 'IT703', 7, 'IT'),
    ('DevOps & Continuous Integration', 'IT704', 7, 'IT'),

    ('Wireless Sensor Networks', 'EC701', 7, 'ECE'),
    ('Digital Image Processing', 'EC702', 7, 'ECE'),
    ('Radar & Navigational Aids', 'EC703', 7, 'ECE'),
    ('Satellite Communications', 'EC704', 7, 'ECE'),

    ('High Voltage Engineering', 'EE701', 7, 'EEE'),
    ('Power Quality & FACTS', 'EE702', 7, 'EEE'),
    ('Electric Vehicles & Battery Tech', 'EE703', 7, 'EEE'),
    ('Industrial Automation & PLC', 'EE704', 7, 'EEE'),

    ('Finite Element Analysis', 'ME701', 7, 'MECH'),
    ('Automobile Engineering', 'ME702', 7, 'MECH'),
    ('Refrigeration & Air Conditioning', 'ME703', 7, 'MECH'),
    ('Robotics & Mechatronics', 'ME704', 7, 'MECH'),

    ('Quantity Surveying & Estimation', 'CE701', 7, 'CIVIL'),
    ('Construction Management & Safety', 'CE702', 7, 'CIVIL'),
    ('Pavement Analysis & Design', 'CE703', 7, 'CIVIL'),
    ('Bridge Engineering', 'CE704', 7, 'CIVIL'),

    -- ==================== SEMESTER 8 ====================
    ('Quantum Computing & Security', 'CS801', 8, 'CSE'),
    ('Autonomous Systems & Edge AI', 'CS802', 8, 'CSE'),
    ('Major Project & Internship', 'CS803', 8, 'CSE'),

    ('Generative AI & LLM Applications', 'IT801', 8, 'IT'),
    ('Cloud Security & Compliance', 'IT802', 8, 'IT'),
    ('Major Project & Internship', 'IT803', 8, 'IT'),

    ('5G Network Architecture', 'EC801', 8, 'ECE'),
    ('Biomedical Instrumentation', 'EC802', 8, 'ECE'),
    ('Major Project & Internship', 'EC803', 8, 'ECE'),

    ('Smart Grid & Energy Storage', 'EE801', 8, 'EEE'),
    ('Flexible AC Transmission', 'EE802', 8, 'EEE'),
    ('Major Project & Internship', 'EE803', 8, 'EEE'),

    ('Additive Manufacturing & 3D Printing', 'ME801', 8, 'MECH'),
    ('Computational Fluid Dynamics', 'ME802', 8, 'MECH'),
    ('Major Project & Internship', 'ME803', 8, 'MECH'),

    ('Earthquake Resistant Design', 'CE801', 8, 'CIVIL'),
    ('Environmental Impact Assessment', 'CE802', 8, 'CIVIL'),
    ('Major Project & Internship', 'CE803', 8, 'CIVIL')
) AS sub(name, code, semester, branch_code)
JOIN public.branches b ON UPPER(b.code) = sub.branch_code
ON CONFLICT DO NOTHING;
