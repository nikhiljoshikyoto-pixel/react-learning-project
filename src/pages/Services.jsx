
import './Services.css';

function Services() {
  const services = [
    {
      number: '01',
      title: 'Consulting',
      description:
        'We provide expert guidance to help you identify opportunities, solve challenges and make informed decisions.'
    },
    {
      number: '02',
      title: 'Development',
      description:
        'We create practical and reliable solutions designed around your business requirements and goals.'
    },
    {
      number: '03',
      title: 'Support & Maintenance',
      description:
        'We provide continued assistance, regular improvements and support to keep your business running smoothly.'
    }
  ];

  return (
    <div className="services-page">

      <section className="page-banner">
        <div className="container">
          <span className="section-label">WHAT WE OFFER</span>
          <h1>Our Services</h1>
          <p>Explore the solutions we provide to help you grow.</p>
        </div>
      </section>

      <section className="services-content section-padding">
        <div className="container">

          <div className="services-intro">
            <h2>Solutions That Make a Difference</h2>
            <p>
              Every business has different requirements.
              That's why we focus on providing services
              that are practical, reliable and effective.
            </p>
          </div>

          <div className="services-list">

            {services.map((service) => (
              <div className="service-item" key={service.number}>

                <span className="service-number">
                  {service.number}
                </span>

                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <span className="service-arrow">↗</span>

              </div>
            ))}

          </div>

        </div>
      </section>

    </div>
  );
}

export default Services;
