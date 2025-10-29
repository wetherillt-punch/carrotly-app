with open('pages/index.jsx', 'r') as f:
    content = f.read()

# Find and replace the service card div with a clickable button
old_service = '''                        {provider.services.map((service, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
                          >
                            <div>
                              <div className="font-medium text-gray-900">{service.name}</div>
                              <div className="flex items-center gap-1 text-sm text-gray-600">
                                <Clock className="w-4 h-4" />
                                {service.duration} min
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-green-600">
                                ${service.price}
                              </div>
                            </div>
                          </div>
                        ))}'''

new_service = '''                        {provider.services.map((service, idx) => (
                          <button
                            key={idx}
                            onClick={() => setBookingModal({ isOpen: true, provider: provider, service: service })}
                            className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg border-2 border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all cursor-pointer text-left"
                          >
                            <div>
                              <div className="font-medium text-gray-900">{service.name}</div>
                              <div className="flex items-center gap-1 text-sm text-gray-600">
                                <Clock className="w-4 h-4" />
                                {service.duration} min
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-green-600">
                                ${service.price}
                              </div>
                              <div className="text-xs text-orange-600 font-semibold mt-1">
                                Click to Book →
                              </div>
                            </div>
                          </button>
                        ))}'''

content = content.replace(old_service, new_service)

with open('pages/index.jsx', 'w') as f:
    f.write(content)

print("✅ Services are now clickable!")
