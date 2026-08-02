import { Card } from "@workspace/ui/components/card"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Textarea } from "@workspace/ui/components/textarea"
import { 
  Camera, 
  GitBranch, 
  Link as LinkIcon, 
  Mail, 
  MessageSquareQuote, 
  Send, 
  Users 
} from "lucide-react"

export function FooterSection() {
  const socials = [
    { label: "LinkedIn", icon: LinkIcon, href: "#" },
    { label: "GitHub", icon: GitBranch, href: "#" },
    { label: "Instagram", icon: Camera, href: "#" },
    { label: "Email", icon: Mail, href: "#" },
    { label: "Facebook", icon: Users, href: "#" },
  ]

  return (
    <footer className="space-y-12">
      {/* 2-Column Grid for Testimonials & Social Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Testimonials Box */}
        <Card id="testimonials" className="p-6 bg-stone-100/40 border-stone-200/80 rounded-2xl shadow-none min-h-[220px]">
          <div className="flex items-center gap-2 text-stone-700 font-medium text-sm mb-4">
            <MessageSquareQuote className="w-4 h-4" />
            <span>Testimonials</span>
          </div>
        </Card>

        {/* Social Links Box */}
        <Card className="p-6 bg-stone-100/40 border-stone-200/80 rounded-2xl shadow-none">
          <div className="flex items-center gap-2 text-stone-700 font-medium text-sm mb-4">
            <LinkIcon className="w-4 h-4" />
            <span>Social Links</span>
          </div>
          <div className="space-y-2">
            {socials.map((social) => {
              const Icon = social.icon
              return (
                <Button 
                  key={social.label} 
                  variant="outline" 
                  className="w-full justify-start gap-3 bg-white/50 border-stone-200 text-stone-700 text-xs h-9 hover:bg-white"
                >
                  <Icon className="w-3.5 h-3.5 text-stone-800" />
                  {social.label}
                </Button>
              )
            })}
          </div>
        </Card>
      </div>

      {/* Get in Touch Box with Sleeping Mascot */}
      <div className="flex flex-col md:flex-row gap-6 items-end">
        {/* Mascot */}
        <div className="w-full md:w-1/3 flex justify-center">
          <img 
            src="/sleeping-mascot.png" 
            alt="Sleeping Mascot" 
            className="w-48 h-48 object-contain"
          />
        </div>

        {/* Form Card */}
        <Card className="p-6 bg-stone-100/40 border-stone-200/80 rounded-2xl shadow-none flex-1 w-full">
          <div className="flex items-center gap-2 text-stone-700 font-medium text-sm mb-4">
            <Send className="w-4 h-4" />
            <span>Get in touch</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <form className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-stone-700">Name</label>
                <Input placeholder="Enter Name" className="bg-stone-200/50 border-none text-xs h-9" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-stone-700">Email</label>
                <Input type="email" placeholder="Enter Email" className="bg-stone-200/50 border-none text-xs h-9" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-stone-700">Message</label>
                <Textarea placeholder="Enter Message..." className="bg-stone-200/50 border-none text-xs min-h-[80px] resize-none" />
              </div>
            </form>

            {/* Sidebar Callout */}
            <div className="space-y-3 pt-4 md:pt-0">
              <h4 className="text-xs font-semibold text-stone-800">Let's Collaborate!</h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                As a UI/UX Designer, I am passionate about bringing your visions into life.
              </p>
              <p className="text-xs text-stone-600 leading-relaxed">
                Get in touch with me, I'm always open to discussing new opportunities, collabs, or to just chat!
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Copyright Footer */}
      <p className="text-center text-xs text-stone-500 pt-6">
        Copyright © vienne. All Rights Reserved.
      </p>
    </footer>
  )
}