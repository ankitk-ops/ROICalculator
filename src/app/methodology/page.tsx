import Header from '@/components/header';
import Footer from '@/components/footer';

export default function MethodologyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-4xl mx-auto prose prose-lg dark:prose-invert space-y-6">
          <h1>Our Calculation Methodology</h1>
          <p>
            The Abstrabit ROI Vision calculator is designed to provide a high-level, strategic estimate of the potential return on investment from implementing AI solutions. Our methodology is built on a foundation of industry-standard financial models, benchmark data, and the specific inputs you provide. Here’s a breakdown of how we approach the calculations.
          </p>
          
          <h2>Core Calculation Principles</h2>
          <p>
            Our model evaluates ROI across several key dimensions of business value:
          </p>
          <ul>
            <li><strong>Cost Savings:</strong> Quantifying efficiencies gained by automating tasks, deflecting inquiries, and reducing operational overhead.</li>
            <li><strong>Revenue Uplift:</strong> Estimating new revenue generated through improved sales processes, lead conversion, and customer value.</li>
            <li><strong>Productivity Gains:</strong> Measuring the value of time saved by employees, allowing them to focus on higher-value activities.</li>
            <li><strong>Risk Avoidance:</strong> Ascribing value to the reduction of costly errors, compliance issues, or security breaches.</li>
          </ul>

          <h2>Key Formulas Explained</h2>
          
          <h3>1. Time Savings &amp; Productivity</h3>
          <p>
            We calculate the value of reclaimed hours by multiplying the number of hours saved by the fully-loaded hourly rate of the employees performing those tasks.
          </p>
          <pre><code>Value = (Hours Saved per Employee per Year) × (Number of Employees) × (Fully-Loaded Hourly Rate)</code></pre>
          
          <h3>2. Customer Service Deflection</h3>
          <p>
            Savings from voice agents and chatbots are calculated by determining the number of interactions handled by AI and multiplying that by the average cost of a human-handled interaction.
          </p>
          <pre><code>Savings = (Total Monthly Interactions × Deflection Rate %) × (Cost per Human Interaction) × 12</code></pre>

          <h3>3. Sales &amp; Revenue Uplift</h3>
          <p>
            This is calculated by estimating the increase in deal closures due to AI-driven efficiencies in the sales funnel.
          </p>
          <pre><code>Uplift = (Monthly Leads × Conversion Rate Uplift %) × (Average Deal Size) × 12</code></pre>

          <h3>4. Payback Period</h3>
          <p>
            This metric determines how quickly you can expect to recover your initial investment. It’s calculated by dividing the upfront implementation costs by the net monthly benefit.
          </p>
          <pre><code>Payback (Months) = Total Investment / (Total Annual Benefits / 12)</code></pre>

          <h3>5. Net ROI</h3>
          <p>
            Net Return on Investment is calculated over a three-year period to provide a comprehensive view of the long-term value, accounting for both benefits and costs.
          </p>
          <pre><code>Net ROI % = ((Total 3-Year Benefits - Total 3-Year Investment) / Total 3-Year Investment) × 100</code></pre>
          
          <h2>Assumptions &amp; Data Sources</h2>
          <p>
            Where specific data is not provided, the calculator uses conservative, industry-benchmarked data for metrics like average handle times, adoption rates, and efficiency gains. These are based on our experience and publicly available market research. The defaults are adjusted based on the company size and industry you select to provide a more relevant starting point.
          </p>
          
          <p>
            For a more detailed, personalized breakdown of this methodology as it applies to your specific business case, we encourage you to <a href="/contact">speak with one of our AI strategy experts</a>.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
