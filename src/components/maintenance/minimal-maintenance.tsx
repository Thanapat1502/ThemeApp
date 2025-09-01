export default function MinimalMaintenancePage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="text-center max-w-md mx-auto">
        {/* Icon */}
        <div className="text-6xl mb-6">🔧</div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          เว็บไซต์ไม่สามารถใช้งานได้ในขณะนี้
        </h1>

        <h2 className="text-xl text-gray-600 mb-6">
          {`Website can't be accecced at the moment.`}
        </h2>

        {/* Message */}
        <p className="text-gray-700 mb-4">กรุณาติดต่อผู้ดูแลระบบ</p>

        <p className="text-gray-600 text-sm mb-8">
          Please contact the administrator.
        </p>

        {/* Contact */}
        <p className="text-gray-600 text-sm">
          ติดต่อ / Contact:
          <a
            href="mailto:support@appthai.com"
            className="text-blue-600 hover:underline ml-1">
            085-099-4775
          </a>
        </p>
      </div>
    </div>
  );
}
