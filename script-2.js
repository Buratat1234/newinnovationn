// ---------- Global State ----------
const appState = {
    currentView: 'view-landing',
    entActiveTab: 'ent-dashboard',
    custActiveTab: 'cus-dashboard',
    entActivePillar: 'ทักษะธุรกิจ', // Default active pillar for entrepreneur courses

    // Chat messages for Mentor/Teacher
    chatMessages: {
        mentor: [
            { sender: 'mentor', text: 'สวัสดีครับ มีอะไรให้ผมช่วยไหมครับ?' },
            { sender: 'user', text: 'อยากสอบถามเรื่องคอร์สเรียนการตลาดครับ' },
            { sender: 'mentor', text: 'ได้เลยครับ คอร์สการตลาดของเราครอบคลุมตั้งแต่พื้นฐานถึงขั้นสูง คุณสนใจด้านไหนเป็นพิเศษไหมครับ?' }
        ],
        teacher: [
            { sender: 'teacher', text: 'ยินดีต้อนรับครับ ครูผู้สอนมีอะไรให้ช่วยไหมครับ?' },
        ]
    },
    // Chat messages for Organization Network
    orgChatMessages: [
        { sender: 'org', text: 'ยินดีต้อนรับสู่เครือข่ายการสอน!' },
        { sender: 'user', text: 'สวัสดีครับ มีข้อมูลอัปเดตหลักสูตรไหมครับ?' }
    ],
    // Chat messages for Customer with Entrepreneur
    cusChatMessages: [
        { sender: 'entrepreneur', text: 'สวัสดีครับ มีอะไรให้ช่วยเกี่ยวกับการสั่งซื้อสินค้าไหมครับ?' },
        { sender: 'user', text: 'สนใจบ้าบิ่นท่าเรือครับ มีบริการจัดส่งไหม?' }
    ]
};

...