import React from "react";
import "./CompanyCard.scss";

// One card per company, with each role (title, dates, bullets) listed inside,
// the same way the CV groups roles under a company.
export default function CompanyCard({company, isDark}) {
  return (
    <div className={isDark ? "company-card company-card-dark" : "company-card"}>
      <img
        className="company-logo"
        src={company.companylogo}
        alt={company.company + " logo"}
      />
      <div className="company-body">
        <div className="company-head">
          <h3 className="company-name">{company.company}</h3>
          {company.location && (
            <span className="company-location">
              <i className="fas fa-map-marker-alt" aria-hidden="true"></i>{" "}
              {company.location}
            </span>
          )}
        </div>
        {company.roles.map((role, i) => (
          <div className="company-role" key={i}>
            <div className="company-role-head">
              <h4 className="company-role-title">{role.role}</h4>
              <span className="company-role-date">
                <i className="far fa-calendar" aria-hidden="true"></i>{" "}
                {role.date}
              </span>
            </div>
            {role.descBullets && (
              <ul className="company-role-bullets">
                {role.descBullets.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
