-- SQL Seed Script for Semester 5 Subjects across CSE, IT, ECE, EEE, MECH, and CIVIL branches

INSERT INTO public.subjects (name, code, semester, branch_id)
SELECT sub.name, sub.code, sub.semester, b.id
FROM (
  VALUES
    -- CSE (Computer Science & Engineering) - Sem 5
    ('Operating Systems', 'CS501', 5, 'CSE'),
    ('Computer Networks', 'CS502', 5, 'CSE'),
    ('Database Management Systems', 'CS503', 5, 'CSE'),
    ('Theory of Computation & Automata', 'CS504', 5, 'CSE'),
    ('Software Engineering', 'CS505', 5, 'CSE'),
    ('Artificial Intelligence Fundamentals', 'CS506', 5, 'CSE'),

    -- IT (Information Technology) - Sem 5
    ('Web Technologies & Frameworks', 'IT501', 5, 'IT'),
    ('Computer Networks & Security', 'IT502', 5, 'IT'),
    ('Database Systems & Cloud SQL', 'IT503', 5, 'IT'),
    ('Object Oriented Software Engineering', 'IT504', 5, 'IT'),
    ('Data Warehousing & Data Mining', 'IT505', 5, 'IT'),
    ('Information Security & Cryptography', 'IT506', 5, 'IT'),

    -- ECE (Electronics & Communication Engineering) - Sem 5
    ('Digital Signal Processing', 'EC501', 5, 'ECE'),
    ('Microprocessors & Microcontrollers', 'EC502', 5, 'ECE'),
    ('Digital Communication Systems', 'EC503', 5, 'ECE'),
    ('Electromagnetic Waves & Transmission Lines', 'EC504', 5, 'ECE'),
    ('VLSI Design Fundamentals', 'EC505', 5, 'ECE'),
    ('Control Systems Engineering', 'EC506', 5, 'ECE'),

    -- EEE (Electrical & Electronics Engineering) - Sem 5
    ('Power Electronics', 'EE501', 5, 'EEE'),
    ('Electrical Power Systems - II', 'EE502', 5, 'EEE'),
    ('Control Systems', 'EE503', 5, 'EEE'),
    ('Microcontrollers & Embedded Systems', 'EE504', 5, 'EEE'),
    ('Electrical Machines - III', 'EE505', 5, 'EEE'),
    ('Linear Integrated Circuits', 'EE506', 5, 'EEE'),

    -- MECH (Mechanical Engineering) - Sem 5
    ('Design of Machine Members - I', 'ME501', 5, 'MECH'),
    ('Heat Transfer', 'ME502', 5, 'MECH'),
    ('Dynamics of Machinery', 'ME503', 5, 'MECH'),
    ('Manufacturing Technology - II', 'ME504', 5, 'MECH'),
    ('Thermal Engineering', 'ME505', 5, 'MECH'),
    ('Industrial Engineering & Management', 'ME506', 5, 'MECH'),

    -- CIVIL (Civil Engineering) - Sem 5
    ('Structural Analysis - II', 'CE501', 5, 'CIVIL'),
    ('Design of Reinforced Concrete Structures', 'CE502', 5, 'CIVIL'),
    ('Geotechnical Engineering - I', 'CE503', 5, 'CIVIL'),
    ('Environmental Engineering - I', 'CE504', 5, 'CIVIL'),
    ('Transportation Engineering - I', 'CE505', 5, 'CIVIL'),
    ('Hydrology & Water Resources Engineering', 'CE506', 5, 'CIVIL')
) AS sub(name, code, semester, branch_code)
JOIN public.branches b ON UPPER(b.code) = sub.branch_code
ON CONFLICT DO NOTHING;
