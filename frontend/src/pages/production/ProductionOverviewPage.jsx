import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Factory,
  Gauge,
  PackageCheck,
  PlayCircle,
  Settings2,
  Wrench,
} from "lucide-react";

import "../../styles/production/productionOverview.css";

function ProductionOverviewPage() {
  return (
    <div className="production-overview-page">
      <section className="production-overview-header">
        <div>
          <p className="production-overview-eyebrow">
            Production
          </p>

          <h1>Production Overview</h1>

          <p>
            Monitor machine activity, production progress,
            urgent jobs, work-in-progress and today's output
            from one control centre.
          </p>
        </div>

        <div className="production-overview-header-meta">
          <CalendarDays size={17} />

          <div>
            <span>Today</span>
            <strong>Live Production View</strong>
          </div>
        </div>
      </section>

      <section className="production-overview-summary-grid">
        <SummaryCard
          title="Machines Running"
          value="12"
          detail="of 17 machines"
          icon={<PlayCircle size={20} />}
          status="running"
        />

        <SummaryCard
          title="Machines Idle"
          value="3"
          detail="Available for allocation"
          icon={<Clock3 size={20} />}
          status="idle"
        />

        <SummaryCard
          title="Under Maintenance"
          value="2"
          detail="Require attention"
          icon={<Wrench size={20} />}
          status="maintenance"
        />

        <SummaryCard
          title="Active Production Jobs"
          value="21"
          detail="Across all machines"
          icon={<Factory size={20} />}
          status="jobs"
        />

        <SummaryCard
          title="Urgent Jobs"
          value="4"
          detail="Priority monitoring"
          icon={<AlertTriangle size={20} />}
          status="urgent"
        />
      </section>

      <section className="production-overview-main-grid">
        <div className="production-overview-card machine-status-card">
          <CardHeader
            icon={<Factory size={19} />}
            title="Machine Status"
            description="Live operational status of production machines."
          />

          <div className="machine-status-grid">
            <MachineCard
              machine="Machine 01"
              product="PP Rod 50mm"
              order="ORD-2026-186"
              status="Running"
              progress="78%"
            />

            <MachineCard
              machine="Machine 02"
              product="HDPE Rod 75mm"
              order="ORD-2026-177"
              status="Running"
              progress="62%"
            />

            <MachineCard
              machine="Machine 03"
              product="PP Sheet 8mm"
              order="ORD-2026-183"
              status="Running"
              progress="44%"
            />

            <MachineCard
              machine="Machine 04"
              product="Available"
              order="No active job"
              status="Idle"
              progress="-"
            />

            <MachineCard
              machine="Machine 05"
              product="Nylon Rod 40mm"
              order="ORD-2026-170"
              status="Running"
              progress="86%"
            />

            <MachineCard
              machine="Machine 06"
              product="Maintenance"
              order="Heating zone inspection"
              status="Maintenance"
              progress="-"
            />
          </div>
        </div>

        <div className="production-overview-card today-production-card">
          <CardHeader
            icon={<Gauge size={19} />}
            title="Today's Production"
            description="Current production performance."
          />

          <MetricRow
            label="Planned Output"
            value="9.8 MT"
          />

          <MetricRow
            label="Produced"
            value="6.4 MT"
          />

          <MetricRow
            label="Pending"
            value="3.4 MT"
          />

          <MetricRow
            label="Completion"
            value="65%"
          />

          <div className="today-production-progress">
            <div>
              <span>Overall Progress</span>
              <strong>65%</strong>
            </div>

            <div className="production-progress-track">
              <div
                className="production-progress-fill"
                style={{
                  width: "65%",
                }}
              />
            </div>
          </div>
        </div>

        <div className="production-overview-card urgent-production-card">
          <CardHeader
            icon={<AlertTriangle size={19} />}
            title="Urgent Production"
            description="Jobs needing priority attention."
          />

          <UrgentJob
            order="ORD-2026-201"
            customer="Apex Engineering"
            product="PP Rod 60mm"
            deadline="Today"
            priority="Critical"
          />

          <UrgentJob
            order="ORD-2026-198"
            customer="Prime Polymer"
            product="HDPE Rod 90mm"
            deadline="Tomorrow"
            priority="Urgent"
          />

          <UrgentJob
            order="ORD-2026-194"
            customer="Galaxy Engineering"
            product="Nylon Rod 45mm"
            deadline="Tomorrow"
            priority="High"
          />
        </div>
      </section>

      <section className="production-overview-card production-jobs-card">
        <CardHeader
          icon={<Settings2 size={19} />}
          title="Active Production Jobs"
          description="Current jobs allocated across production."
        />

        <div className="production-jobs-table-wrapper">
          <table className="production-jobs-table">
            <thead>
              <tr>
                <th>Order No.</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Machine</th>
                <th>Planned Qty</th>
                <th>Produced</th>
                <th>Progress</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <ProductionJobRow
                order="ORD-2026-186"
                customer="Sharma Industries"
                product="PP Rod 50mm"
                machine="Machine 01"
                planned="5.2 MT"
                produced="4.1 MT"
                progress="78%"
                priority="Critical"
                status="Running"
              />

              <ProductionJobRow
                order="ORD-2026-177"
                customer="Prime Polymer"
                product="HDPE Rod 75mm"
                machine="Machine 02"
                planned="6.4 MT"
                produced="4.0 MT"
                progress="62%"
                priority="Urgent"
                status="Running"
              />

              <ProductionJobRow
                order="ORD-2026-183"
                customer="ABC Plastics"
                product="PP Sheet 8mm"
                machine="Machine 03"
                planned="4.1 MT"
                produced="1.8 MT"
                progress="44%"
                priority="High"
                status="Running"
              />

              <ProductionJobRow
                order="ORD-2026-170"
                customer="Kohinoor Corp."
                product="Nylon Rod 40mm"
                machine="Machine 05"
                planned="2.5 MT"
                produced="2.1 MT"
                progress="86%"
                priority="Normal"
                status="Running"
              />
            </tbody>
          </table>
        </div>
      </section>

      <section className="production-overview-bottom-grid">
        <div className="production-overview-card">
          <CardHeader
            icon={<PackageCheck size={19} />}
            title="Work in Progress"
            description="Production currently between start and completion."
          />

          <WipRow
            label="Running Jobs"
            value="12"
          />

          <WipRow
            label="Awaiting Machine"
            value="5"
          />

          <WipRow
            label="On Hold"
            value="2"
          />

          <WipRow
            label="Ready for Quality Check"
            value="4"
          />
        </div>

        <div className="production-overview-card">
          <CardHeader
            icon={<CheckCircle2 size={19} />}
            title="Quality Snapshot"
            description="Today's production quality performance."
          />

          <QualityRow
            label="Accepted"
            value="6.1 MT"
            status="good"
          />

          <QualityRow
            label="Rejected"
            value="0.12 MT"
            status="bad"
          />

          <QualityRow
            label="Rework"
            value="0.18 MT"
            status="warning"
          />

          <QualityRow
            label="Quality Rate"
            value="95.3%"
            status="good"
          />
        </div>

        <div className="production-overview-card">
          <CardHeader
            icon={<Clock3 size={19} />}
            title="Recent Production Activity"
            description="Latest production movements."
          />

          <ActivityRow
            title="Machine 01 production updated"
            detail="ORD-2026-186 reached 78% completion."
            time="10 min ago"
          />

          <ActivityRow
            title="Machine 04 became available"
            detail="Previous production job completed."
            time="24 min ago"
          />

          <ActivityRow
            title="Quality check completed"
            detail="ORD-2026-165 approved for dispatch."
            time="42 min ago"
          />

          <ActivityRow
            title="Machine 06 moved to maintenance"
            detail="Heating zone inspection required."
            time="1 hr ago"
          />
        </div>
      </section>
    </div>
  );
}

function CardHeader({
  icon,
  title,
  description,
}) {
  return (
    <div className="production-card-header">
      <div className="production-card-icon">
        {icon}
      </div>

      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  detail,
  icon,
  status,
}) {
  return (
    <div
      className={`production-summary-card ${status}`}
    >
      <div className="production-summary-icon">
        {icon}
      </div>

      <div>
        <p>{title}</p>
        <h3>{value}</h3>
        <span>{detail}</span>
      </div>
    </div>
  );
}

function MachineCard({
  machine,
  product,
  order,
  status,
  progress,
}) {
  const statusClass = status
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <div className="machine-card">
      <div className="machine-card-top">
        <strong>{machine}</strong>

        <span
          className={`machine-status ${statusClass}`}
        >
          {status}
        </span>
      </div>

      <h4>{product}</h4>

      <p>{order}</p>

      <div className="machine-card-bottom">
        <span>Progress</span>
        <strong>{progress}</strong>
      </div>
    </div>
  );
}

function MetricRow({
  label,
  value,
}) {
  return (
    <div className="production-metric-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function UrgentJob({
  order,
  customer,
  product,
  deadline,
  priority,
}) {
  return (
    <div className="urgent-production-row">
      <div>
        <strong>{order}</strong>
        <h4>{customer}</h4>
        <p>{product}</p>
      </div>

      <div className="urgent-production-meta">
        <span>{deadline}</span>

        <strong
          className={`production-priority ${priority.toLowerCase()}`}
        >
          {priority}
        </strong>
      </div>
    </div>
  );
}

function ProductionJobRow({
  order,
  customer,
  product,
  machine,
  planned,
  produced,
  progress,
  priority,
  status,
}) {
  return (
    <tr>
      <td>
        <strong>{order}</strong>
      </td>

      <td>{customer}</td>
      <td>{product}</td>
      <td>{machine}</td>
      <td>{planned}</td>
      <td>{produced}</td>

      <td>
        <div className="job-progress-cell">
          <div className="job-progress-track">
            <div
              className="job-progress-fill"
              style={{
                width: progress,
              }}
            />
          </div>

          <span>{progress}</span>
        </div>
      </td>

      <td>
        <span
          className={`production-priority ${priority.toLowerCase()}`}
        >
          {priority}
        </span>
      </td>

      <td>
        <span className="production-running-status">
          {status}
        </span>
      </td>
    </tr>
  );
}

function WipRow({
  label,
  value,
}) {
  return (
    <div className="production-info-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function QualityRow({
  label,
  value,
  status,
}) {
  return (
    <div className="production-info-row">
      <span>{label}</span>

      <strong
        className={`quality-value ${status}`}
      >
        {value}
      </strong>
    </div>
  );
}

function ActivityRow({
  title,
  detail,
  time,
}) {
  return (
    <div className="production-activity-row">
      <div className="production-activity-dot" />

      <div>
        <strong>{title}</strong>
        <p>{detail}</p>
      </div>

      <span>{time}</span>
    </div>
  );
}

export default ProductionOverviewPage;