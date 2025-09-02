import React from 'react';
import mond from './mond.jpg';
// Component ย่อยๆ
const Avatar = () => (
    <img 
        src={mond} 
        alt="User Avatar"
        style={{
            borderRadius: '50%',
            width: '50px',
            height: '50px',
            border: '2px solid #000000ff'
        }}
    />
);

const UserName = () => (
    <h3 style={{ color: '#000000ff', margin: '10px 0' }}>
        วรรัตน์ หลักฐาน
    </h3>
);

const UserBio = () => (
    <p style={{ color: '#666', fontSize: '14px' }}>
        รหัสนักศึกษา : 660710737 <br/>
        คณะ : วิทยาศาสตร์ <br/>
        สาขาวิชา : เทคโนโลยีสารสนเทศ <br/>
    </p>
);

// Component หลักที่ประกอบจาก components ย่อย
const UserCard = () => {
    return (
        <div style={{
            padding: '20px',
            borderRadius: '12px',
            textAlign: 'center',
            backgroundColor: '#DBE2D2',
            maxWidth: '300px',
            height: '300px',
            margin: '50px auto',
            
        }}>
            <Avatar />
            <UserName />
            <UserBio />
        </div>
    );
};

export default UserCard;