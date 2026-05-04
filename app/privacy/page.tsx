"use client"

import { SectionHeader } from "@/components/shared/section-header"

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-16 space-y-10">

      <SectionHeader
        title="Privacy Policy"
        description="How AI1NET collects, uses, and protects your data"
      />

      <div className="neo-border neo-shadow bg-muted p-8 md:p-12 rounded-2xl space-y-8 max-w-4xl">

        <p className="text-muted-foreground">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        {/* Intro */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">1. Overview</h2>
          <p className="text-muted-foreground">
            AI1NET is a unified AI orchestration layer. We are committed to protecting your privacy 
            and ensuring transparency in how your data is handled.
          </p>
        </section>

        {/* Data Collection */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">2. Information We Collect</h2>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2">
            <li>Basic account information (if you sign in)</li>
            <li>Usage data (features used, interactions)</li>
            <li>Technical data (device, browser, IP address)</li>
            <li>Optional inputs you provide to AI tools</li>
          </ul>
        </section>

        {/* Usage */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">3. How We Use Data</h2>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2">
            <li>To provide and improve AI1NET services</li>
            <li>To route requests to the most suitable AI models</li>
            <li>To enhance performance and user experience</li>
            <li>To maintain platform security</li>
          </ul>
        </section>

        {/* AI Routing */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">4. AI Model Interaction</h2>
          <p className="text-muted-foreground">
            AI1NET may route your requests to third-party AI providers. Your input may be processed 
            by these services depending on the selected model. We aim to minimize unnecessary data sharing.
          </p>
        </section>

        {/* Security */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">5. Data Security</h2>
          <p className="text-muted-foreground">
            We implement industry-standard security measures to protect your data. However, no system 
            is completely secure, and we cannot guarantee absolute protection.
          </p>
        </section>

        {/* Cookies */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">6. Cookies</h2>
          <p className="text-muted-foreground">
            AI1NET may use cookies or similar technologies to improve functionality and analyze usage.
          </p>
        </section>

        {/* User Rights */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">7. Your Rights</h2>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2">
            <li>Access or request deletion of your data</li>
            <li>Opt out of certain tracking features</li>
            <li>Control how your data is used</li>
          </ul>
        </section>

        {/* Updates */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">8. Updates</h2>
          <p className="text-muted-foreground">
            This policy may be updated from time to time. Continued use of AI1NET means you accept 
            any changes.
          </p>
        </section>

        {/* Contact */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">9. Contact</h2>
          <p className="text-muted-foreground">
            For any questions about this Privacy Policy, please contact us through official channels.
          </p>
        </section>

      </div>
    </div>
  )
}