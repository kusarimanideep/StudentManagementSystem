/* Demo data for EduSphere SMS UI modules */
const MOCK = {
    auditLogs: [
        { user: 'superadmin', timestamp: '2026-07-17 09:12:04', ip: '192.168.1.10', action: 'Updated IP whitelist rule #3' },
        { user: 'admin', timestamp: '2026-07-17 08:45:22', ip: '10.0.0.45', action: 'Processed fee payment — Invoice #INV-2041' },
        { user: 'faculty', timestamp: '2026-07-16 16:30:11', ip: '172.16.0.88', action: 'Submitted gradebook marks — CS-101' },
        { user: 'admin', timestamp: '2026-07-16 14:02:33', ip: '10.0.0.45', action: 'Enrolled student — Priya Sharma' },
        { user: 'student', timestamp: '2026-07-16 11:18:09', ip: '203.0.113.22', action: 'Downloaded report card — Term 2' },
        { user: 'superadmin', timestamp: '2026-07-15 17:55:01', ip: '192.168.1.10', action: 'Modified permission matrix — ROLE_FACULTY' }
    ],
    ipWhitelist: [
        { id: 1, label: 'Admin Office LAN', cidr: '10.0.0.0/24', enabled: true },
        { id: 2, label: 'Super Admin VPN', cidr: '192.168.1.0/24', enabled: true },
        { id: 3, label: 'Guest Wi-Fi', cidr: '172.16.50.0/24', enabled: false }
    ],
    permissions: [
        { module: 'Students CRUD', superAdmin: true, admin: true, faculty: 'read/edit', student: 'read-self' },
        { module: 'Enrollment Wizard', superAdmin: true, admin: true, faculty: false, student: false },
        { module: 'Fee Processing', superAdmin: true, admin: true, faculty: false, student: 'pay-self' },
        { module: 'Gradebook', superAdmin: true, admin: 'read', faculty: true, student: 'read-self' },
        { module: 'Audit Logs', superAdmin: true, admin: false, faculty: false, student: false },
        { module: 'IP Whitelist', superAdmin: true, admin: false, faculty: false, student: false },
        { module: 'Broadcast Comms', superAdmin: true, admin: true, faculty: 'class-only', student: 'receive' }
    ],
    budget: {
        total: 2450000,
        collected: 1987500,
        pending: 462500,
        categories: [
            { name: 'Tuition', allocated: 1800000, spent: 1520000 },
            { name: 'Transport', allocated: 320000, spent: 245000 },
            { name: 'Labs & Equipment', allocated: 180000, spent: 122500 },
            { name: 'Scholarships', allocated: 150000, spent: 100000 }
        ]
    },
    roster: [
        { id: 'STU-1001', name: 'Aarav Mehta', grade: '10-A', attendance: '94%', gpa: '3.8' },
        { id: 'STU-1002', name: 'Priya Sharma', grade: '10-A', attendance: '98%', gpa: '3.9' },
        { id: 'STU-1003', name: 'Rohan Das', grade: '10-A', attendance: '87%', gpa: '3.4' },
        { id: 'STU-1004', name: 'Sneha Iyer', grade: '10-A', attendance: '91%', gpa: '3.6' },
        { id: 'STU-1005', name: 'Kabir Singh', grade: '10-A', attendance: '76%', gpa: '3.1' }
    ],
    gradebook: {
        subjects: ['Math', 'Science', 'English', 'History', 'PE'],
        students: [
            { name: 'Aarav Mehta', marks: [88, 92, 85, 78, 90] },
            { name: 'Priya Sharma', marks: [95, 94, 91, 89, 93] },
            { name: 'Rohan Das', marks: [72, 80, 76, 70, 85] },
            { name: 'Sneha Iyer', marks: [84, 86, 88, 82, 88] },
            { name: 'Kabir Singh', marks: [65, 70, 68, 62, 80] }
        ]
    },
    assignments: [
        { title: 'Algebra Problem Set 4', due: '2026-07-22', class: '10-A Math', status: 'Published' },
        { title: 'Lab Report — Photosynthesis', due: '2026-07-25', class: '10-A Science', status: 'Draft' },
        { title: 'Essay — Modern Literature', due: '2026-07-28', class: '10-A English', status: 'Published' }
    ],
    incidents: [
        { student: 'Kabir Singh', date: '2026-07-14', type: 'Tardiness', severity: 'Low', notes: 'Late to 2nd period' },
        { student: 'Rohan Das', date: '2026-07-10', type: 'Disruption', severity: 'Medium', notes: 'Repeated talking during lecture' }
    ],
    attendanceToday: [
        { name: 'Aarav Mehta', status: 'present', time: '08:02', method: 'RFID' },
        { name: 'Priya Sharma', status: 'present', time: '07:58', method: 'Biometric' },
        { name: 'Rohan Das', status: 'late', time: '08:22', method: 'Manual' },
        { name: 'Sneha Iyer', status: 'present', time: '08:01', method: 'RFID' },
        { name: 'Kabir Singh', status: 'absent', time: '—', method: '—' }
    ],
    reportCard: {
        term: 'Term 2 — 2025-26',
        gpa: 3.72,
        subjects: [
            { name: 'Mathematics', grade: 'A', score: 88, teacher: 'Mr. Kapoor' },
            { name: 'Science', grade: 'A-', score: 85, teacher: 'Dr. Menon' },
            { name: 'English', grade: 'B+', score: 82, teacher: 'Ms. Roy' },
            { name: 'History', grade: 'A', score: 90, teacher: 'Mr. Pillai' },
            { name: 'Physical Education', grade: 'A', score: 92, teacher: 'Coach Nair' }
        ]
    },
    attendanceCalendar: [
        { date: '2026-07-01', status: 'present' }, { date: '2026-07-02', status: 'present' },
        { date: '2026-07-03', status: 'late' }, { date: '2026-07-04', status: 'present' },
        { date: '2026-07-07', status: 'absent' }, { date: '2026-07-08', status: 'present' },
        { date: '2026-07-09', status: 'present' }, { date: '2026-07-10', status: 'present' },
        { date: '2026-07-11', status: 'present' }, { date: '2026-07-14', status: 'late' },
        { date: '2026-07-15', status: 'present' }, { date: '2026-07-16', status: 'present' },
        { date: '2026-07-17', status: 'present' }
    ],
    invoices: [
        { id: 'INV-2041', date: '2026-07-01', desc: 'Term 2 Tuition', amount: 45000, status: 'Paid' },
        { id: 'INV-2088', date: '2026-07-10', desc: 'Transport Fee — Q3', amount: 8500, status: 'Pending' },
        { id: 'INV-1990', date: '2026-04-01', desc: 'Term 1 Tuition', amount: 45000, status: 'Paid' }
    ],
    announcements: [
        { title: 'Parent-Teacher Meeting — July 25', date: '2026-07-16', priority: 'high', body: 'All parents are invited to meet class teachers between 10 AM and 2 PM.' },
        { title: 'Science Fair Registration Open', date: '2026-07-14', priority: 'normal', body: 'Students in grades 9–12 may register projects by July 30.' },
        { title: 'Holiday Notice — Independence Day', date: '2026-07-12', priority: 'normal', body: 'Campus closed on August 15. Classes resume August 18.' }
    ],
    messages: [
        { id: 1, from: 'Ms. Roy (English)', preview: 'Your essay draft feedback is ready...', unread: true, time: '10:32 AM' },
        { id: 2, from: 'Admin Office', preview: 'Fee reminder for INV-2088', unread: true, time: 'Yesterday' },
        { id: 3, from: 'Coach Nair', preview: 'Sports day practice schedule', unread: false, time: 'Jul 14' }
    ],
    chatThread: [
        { sender: 'Ms. Roy', text: 'Hi Aarav, I reviewed your essay draft.', time: '10:28 AM', self: false },
        { sender: 'You', text: 'Thank you! Could you clarify the thesis section?', time: '10:30 AM', self: true },
        { sender: 'Ms. Roy', text: 'Your essay draft feedback is ready. Focus on strengthening paragraph 2.', time: '10:32 AM', self: false }
    ],
    seats: [
        { section: 'Grade 10-A', total: 40, filled: 38, waitlist: 3 },
        { section: 'Grade 10-B', total: 40, filled: 40, waitlist: 7 },
        { section: 'Grade 9-A', total: 35, filled: 32, waitlist: 1 },
        { section: 'Grade 9-B', total: 35, filled: 28, waitlist: 0 }
    ],
    enrollmentSteps: ['Personal Info', 'Academic History', 'Documents', 'Seat Selection', 'Review & Submit']
};
