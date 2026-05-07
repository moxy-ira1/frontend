import { useState } from 'react'
import { Search, Plus, Send, MessageSquare, User, Clock, Check } from 'lucide-react'

const MessagesManagement = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedConversation, setSelectedConversation] = useState(null)
  const [showComposeModal, setShowComposeModal] = useState(false)

  const conversations = [
    {
      id: 1,
      name: 'John Doe',
      role: 'Donor',
      lastMessage: 'Thank you for the reminder about my donation.',
      time: '2 hours ago',
      unread: 2,
      avatar: 'JD'
    },
    {
      id: 2,
      name: 'Jane Smith',
      role: 'Worker',
      lastMessage: 'Blood test results are ready for review.',
      time: '5 hours ago',
      unread: 0,
      avatar: 'JS'
    },
    {
      id: 3,
      name: 'Dr. Wilson',
      role: 'BTD',
      lastMessage: 'Please check the inventory levels for O+ blood.',
      time: '1 day ago',
      unread: 1,
      avatar: 'DW'
    }
  ]

  const messages = [
    {
      id: 1,
      sender: 'John Doe',
      content: 'Hi, I would like to schedule a donation appointment.',
      time: '10:00 AM',
      isMe: false
    },
    {
      id: 2,
      sender: 'Me',
      content: 'Hello John! We have availability tomorrow at 2 PM. Would that work for you?',
      time: '10:15 AM',
      isMe: true
    },
    {
      id: 3,
      sender: 'John Doe',
      content: 'Yes, that sounds perfect. Thank you!',
      time: '10:30 AM',
      isMe: false
    },
    {
      id: 4,
      sender: 'John Doe',
      content: 'Thank you for the reminder about my donation.',
      time: '11:00 AM',
      isMe: false
    }
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-primary-black">Messages</h1>
          <p className="text-primary-gray">Communicate with donors, workers, and staff</p>
        </div>
        <button 
          onClick={() => setShowComposeModal(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Compose Message
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversations List */}
        <div className="lg:col-span-1">
          <div className="card">
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary-gray" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>
            <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
              {conversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation)}
                  className={`p-4 hover:bg-gray-50 cursor-pointer ${
                    selectedConversation?.id === conversation.id ? 'bg-gray-50' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="h-10 w-10 bg-accent-red rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">{conversation.avatar}</span>
                      </div>
                      {conversation.unread > 0 && (
                        <div className="absolute -top-1 -right-1 h-5 w-5 bg-accent-red rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">{conversation.unread}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-primary-black truncate">
                          {conversation.name}
                        </p>
                        <p className="text-xs text-primary-gray">{conversation.time}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-primary-gray">{conversation.role}</p>
                      </div>
                      <p className="text-sm text-primary-gray truncate mt-1">
                        {conversation.lastMessage}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="lg:col-span-2">
          {selectedConversation ? (
            <div className="card h-96 flex flex-col">
              {/* Conversation Header */}
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 bg-accent-red rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">{selectedConversation.avatar}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-primary-black">{selectedConversation.name}</p>
                      <p className="text-xs text-primary-gray">{selectedConversation.role}</p>
                    </div>
                  </div>
                  <button className="text-primary-gray hover:text-primary-black">
                    <User className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isMe ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.isMe
                          ? 'bg-accent-red text-white'
                          : 'bg-gray-100 text-primary-black'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.isMe ? 'text-red-100' : 'text-primary-gray'
                      }`}>
                        {message.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    className="flex-1 input-field"
                  />
                  <button className="btn-primary">
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="card h-96 flex items-center justify-center">
              <div className="text-center">
                <MessageSquare className="h-12 w-12 text-primary-gray mx-auto mb-4" />
                <p className="text-primary-gray">Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compose Message Modal */}
      {showComposeModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-black opacity-50" onClick={() => setShowComposeModal(false)} />
            <div className="relative bg-white rounded-lg max-w-lg w-full p-6">
              <h3 className="text-lg font-semibold text-primary-black mb-4">
                Compose Message
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="label">Recipient</label>
                  <select className="input-field">
                    <option>Select recipient</option>
                    <option>John Doe - Donor</option>
                    <option>Jane Smith - Worker</option>
                    <option>Dr. Wilson - BTD</option>
                  </select>
                </div>
                <div>
                  <label className="label">Subject</label>
                  <input type="text" className="input-field" placeholder="Message subject" />
                </div>
                <div>
                  <label className="label">Message</label>
                  <textarea className="input-field" rows="4" placeholder="Type your message..."></textarea>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowComposeModal(false)}
                  className="btn-outline"
                >
                  Cancel
                </button>
                <button className="btn-primary">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MessagesManagement
