/**
 * Permission Gate
 * Admin sozlamalaridagi funksiya ruxsati (masalan createOrder, createTransport)
 * o'chirilgan bo'lsa sahifa o'rniga tushuntirish ko'rsatadi. Server ham shu
 * ruxsatni tekshiradi — bu faqat foydalanuvchiga bo'sh forma ko'rsatmaslik uchun.
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import TopBar from './TopBar';
import { useMobileAuth } from '../context/MobileAuthContext';

const NO_ACCESS_TEXT = {
  createOrder: "Yuk e'loni yaratish uchun ruxsat yo'q.",
  createTransport: "Mashina e'loni yaratish uchun ruxsat yo'q.",
};

export default function PermissionGate({ permission, title, children }) {
  const navigate = useNavigate();
  const { permissions } = useMobileAuth();

  // Ruxsatlar hali yuklanmagan bo'lsa sahifani to'smaymiz — server baribir tekshiradi.
  if (!permissions || permissions[permission] === true) {
    return children;
  }

  return (
    <>
      <TopBar title={title} showBack onBack={() => navigate(-1)} />
      <main className="m-content">
        <div className="m-empty">
          <div className="m-empty-icon">🚫</div>
          <h3 className="m-empty-title">{NO_ACCESS_TEXT[permission] || "Ruxsat yo'q."}</h3>
          <p className="m-empty-text">Savollar bo&apos;lsa @yukborsupport bilan bog&apos;laning.</p>
        </div>
      </main>
    </>
  );
}
