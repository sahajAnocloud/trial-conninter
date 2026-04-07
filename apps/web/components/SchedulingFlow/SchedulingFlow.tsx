import React from 'react';
import styles from './SchedulingFlow.module.css';
import { 
  Building2, 
  Smartphone, 
  Settings, 
  FileSpreadsheet, 
  MessageSquare,
  Search,
  Link2,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  Mail,
  Bell,
  LayoutDashboard,
  RefreshCw,
  Zap,
  Lock
} from 'lucide-react';

const SchedulingFlow = () => {
  return (
    <section className={styles.section} id="how-it-works">
      <div className={styles.header}>
        <span className={styles.eyebrow}>HOW IT WORKS</span>
        <h2 className={styles.heading}>
          Unified Scheduling Platform. <br />
          Faster Hospital Access.
        </h2>
        <p className={styles.subheading}>
          Plug Conninter into your existing CRM, spreadsheets, and hospital systems <br />
          — and let the platform run your visit scheduling end-to-end.
        </p>
      </div>

      <div className={styles.flowContainer}>
        {/* Left Column: Sources */}
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>DATA & SCHEDULING SOURCES</h3>
          <div className={styles.sourceItems}>
            <div className={styles.item}>
              <div className={`${styles.iconWrapper} ${styles.blue}`}>
                <Building2 size={20} />
              </div>
              <div className={styles.itemContent}>
                <h4>Pharma CRM</h4>
                <p>Veeva · Salesforce · SAP</p>
              </div>
            </div>
            <div className={styles.item}>
              <div className={`${styles.iconWrapper} ${styles.green}`}>
                <Smartphone size={20} />
              </div>
              <div className={styles.itemContent}>
                <h4>Conninter Mobile App</h4>
                <p>iOS · Android · PWA</p>
              </div>
            </div>
            <div className={styles.item}>
              <div className={`${styles.iconWrapper} ${styles.purple}`}>
                <Settings size={20} />
              </div>
              <div className={styles.itemContent}>
                <h4>Hospital Admin Portal</h4>
                <p>Slot management · Rules</p>
              </div>
            </div>
            <div className={styles.item}>
              <div className={`${styles.iconWrapper} ${styles.orange}`}>
                <FileSpreadsheet size={20} />
              </div>
              <div className={styles.itemContent}>
                <h4>Excel / CSV Upload</h4>
                <p>Bulk rep schedules</p>
              </div>
            </div>
            <div className={`${styles.item} ${styles.whatsappBot}`}>
              <div className={`${styles.iconWrapper} ${styles.teal}`}>
                <MessageSquare size={20} />
              </div>
              <div className={styles.itemContent}>
                <h4>WhatsApp Bot</h4>
                <p>Instant rep booking</p>
              </div>
            </div>
          </div>
        </div>

        {/* Center Column: Workflow */}
        <div className={styles.workflowColumn}>
          <div className={styles.workflowCard}>
            <div className={styles.conninterBadge}>Conninter</div>
            <h3 className={styles.workflowTitle}>LIVE SCHEDULING WORKFLOW</h3>
            
            <div className={styles.stepsContainer}>
              <div className={styles.step}>
                <div className={`${styles.stepIcon} ${styles.stepActive}`}>
                  <Search size={18} />
                </div>
                <span>Search</span>
                <div className={styles.connector}><CheckCircle2 size={12} className={styles.checkIcon} /></div>
              </div>
              <div className={styles.step}>
                <div className={`${styles.stepIcon} ${styles.stepActive}`}>
                  <Link2 size={18} />
                </div>
                <span>Match</span>
                <div className={styles.connector}><CheckCircle2 size={12} className={styles.checkIcon} /></div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepIcon}>
                  <Calendar size={18} />
                </div>
                <span>Book</span>
                <div className={styles.connector}></div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepIcon}>
                  <ShieldCheck size={18} />
                </div>
                <span>Verify</span>
                <div className={styles.connector}></div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepIcon}>
                  <CheckCircle2 size={18} />
                </div>
                <span>Confirm</span>
              </div>
            </div>

            <div className={styles.featuresGrid}>
              <div className={styles.featureItem}>
                <Zap size={16} />
                <span>140+ Parameters</span>
              </div>
              <div className={styles.featureItem}>
                <RefreshCw size={16} />
                <span>Conflict Resolution</span>
              </div>
              <div className={styles.featureItem}>
                <Zap size={16} />
                <span>Real-Time Sync</span>
              </div>
              <div className={styles.featureItem}>
                <Lock size={16} />
                <span>Rule Enforcement</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Downstream */}
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>YOUR DOWNSTREAM STACK</h3>
          <div className={styles.sourceItems}>
            <div className={styles.item}>
              <div className={`${styles.iconWrapper} ${styles.blueLight}`}>
                <Mail size={20} />
              </div>
              <div className={styles.itemContent}>
                <h4>Email Notifications</h4>
                <p>Reps · Hospital staff</p>
              </div>
            </div>
            <div className={styles.item}>
              <div className={`${styles.iconWrapper} ${styles.greenLight}`}>
                <Bell size={20} />
              </div>
              <div className={styles.itemContent}>
                <h4>WhatsApp Alerts</h4>
                <p>Instant confirmations</p>
              </div>
            </div>
            <div className={styles.item}>
              <div className={`${styles.iconWrapper} ${styles.orangeLight}`}>
                <Calendar size={20} />
              </div>
              <div className={styles.itemContent}>
                <h4>Google Calendar</h4>
                <p>Auto-sync appointments</p>
              </div>
            </div>
            <div className={styles.item}>
              <div className={`${styles.iconWrapper} ${styles.purpleLight}`}>
                <LayoutDashboard size={20} />
              </div>
              <div className={styles.itemContent}>
                <h4>Hospital Dashboard</h4>
                <p>Visitor management UI</p>
              </div>
            </div>
            <div className={styles.item}>
              <div className={styles.iconWrapper}>
                <Building2 size={20} />
              </div>
              <div className={styles.itemContent}>
                <h4>Pharma CRM Sync</h4>
                <p>Automatic rep activity</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SchedulingFlow;
