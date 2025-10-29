import re

# Read the file
with open('pages/index.jsx', 'r') as f:
    content = f.read()

# 1. Add bookingModal state after chatExpanded
content = content.replace(
    "const [chatExpanded, setChatExpanded] = useState(false);",
    "const [chatExpanded, setChatExpanded] = useState(false);\n  const [bookingModal, setBookingModal] = useState({ isOpen: false, provider: null, service: null });"
)

# 2. Make button clickable - find the Book Appointment button
old_button = '<button className="w-full mt-4 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold">\n                      Book Appointment\n                    </button>'
new_button = '<button\n                      onClick={() => setBookingModal({ isOpen: true, provider: provider, service: provider.services[0] })}\n                      className="w-full mt-4 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold"\n                    >\n                      Book Appointment\n                    </button>'
content = content.replace(old_button, new_button)

# 3. Add BookingModal before the closing tags at the very end
# Find the last </> and add the modal before it
content = content.replace(
    '    </>\n  );\n}',
    '''        {/* Booking Modal */}
        <BookingModal
          isOpen={bookingModal.isOpen}
          onClose={() => setBookingModal({ isOpen: false, provider: null, service: null })}
          provider={bookingModal.provider}
          service={bookingModal.service}
        />
    </>
  );
}'''
)

# Write the file
with open('pages/index.jsx', 'w') as f:
    f.write(content)

print("✅ File updated successfully!")
