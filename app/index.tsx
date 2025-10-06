import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, SafeAreaView, TextInput, Dimensions } from 'react-native';
import { Home, Map, Pill, MoreHorizontal, AlertTriangle, PhoneCall, CheckCircle, Clock, Calendar, Search } from 'lucide-react-native';

const { width } = Dimensions.get('window');

// --- Component: Metric Card (Reusable) ---
const MetricCard = ({ title, value, unit, color }) => (
  <View style={[styles.metricCard, { borderColor: color }]}>
    <Text style={styles.metricCardTitle}>{title}</Text>
    <Text style={[styles.metricCardValue, { color }]}>{value}</Text>
    <Text style={styles.metricCardUnit}>{unit}</Text>
  </View>
);

// --- Component: Location Card (Smaller) ---
const LocationCard = () => (
    <View style={styles.locationCard}>
        <Text style={styles.metricCardTitle}>Location</Text>
        <Text style={styles.locationCardText}>Home:</Text>
        <Text style={styles.locationCardSubText}>Safe Zone</Text>
        <View style={styles.locationCardIcon}>
            <Map color="white" size={20} />
        </View>
    </View>
);

// --- Component: Alert Card ---
const AlertCard = ({ onAcknowledge, onCallEmergency }) => (
  <View style={styles.alertCard}>
    <View style={styles.alertHeader}>
        <Text style={styles.alertTitle}>FALL DETECTED!</Text>
        <AlertTriangle color="white" size={24} />
    </View>
    <Text style={styles.alertTime}>10:35 AM</Text>
    <View style={styles.alertButtons}>
      <TouchableOpacity 
        style={[styles.alertButton, styles.acknowledgeButton]} 
        onPress={onAcknowledge}
      >
        <CheckCircle size={20} color="white" style={{ marginRight: 8 }} />
        <Text style={styles.alertButtonText}>Acknowledge</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={[styles.alertButton, styles.callButton]} 
        onPress={onCallEmergency}
      >
        <PhoneCall size={20} color="white" style={{ marginRight: 8 }} />
        <Text style={styles.alertButtonText}>Call Emergency</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// --- Component: Dashboard Home View ---
const HomeView = ({ onAcknowledge, onCallEmergency }) => (
    <>
        <Text style={styles.viewTitle}>Home Dashboard</Text>
        <AlertCard onAcknowledge={onAcknowledge} onCallEmergency={onCallEmergency} />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          <MetricCard title="Heart Rate" value="72" unit="bpm" color="#20c997" />
          <MetricCard title="SpO2" value="98%" unit="saturation" color="#007bff" />
          <LocationCard />
        </ScrollView>

        <View style={styles.medicineReminder}>
            <View>
                <Text style={styles.metricCardTitle}>Next Medicine:</Text>
                <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 4 }}>
                    <Text style={styles.medicineName}>Amlodipine (5mg)</Text>
                    <Text style={styles.medicineTime}>at 11:00 AM</Text>
                </View>
            </View>
            <Clock color="#6B7280" size={24} />
        </View>
    </>
);

// --- Component: Map View ---
const MapView = () => (
    <>
        <Text style={styles.viewTitle}>Map & Tracking</Text>
        <View style={styles.mapContainer}>
            <Map size={48} color="#007bff" />
            <Text style={styles.mapText}>Live Location Feed</Text>
            <Text style={styles.mapSubText}>Current location tracking simulated here.</Text>
        </View>
        <View style={styles.safeZones}>
            <Text style={styles.safeZonesTitle}>Safe Zones</Text>
            <Text style={styles.safeZoneItem}><Map size={16} color="#28a745" style={{marginRight: 8}}/> Home: 123 Main St (Active)</Text>
            <Text style={styles.safeZoneItem}><Map size={16} color="#ffc107" style={{marginRight: 8}}/> Doctors Office: 456 Oak Ave</Text>
        </View>
    </>
);

// --- Component: Medicine View ---
const MedicineView = () => (
    <>
        <Text style={styles.viewTitle}>Medicine Schedule</Text>
        
        <View style={styles.searchBar}>
            <Search size={20} color="#9CA3AF" style={{ marginRight: 8 }} />
            <TextInput 
                placeholder="Search medication or filter by day"
                style={styles.searchInput}
            />
            <Calendar size={20} color="#6B7280" />
        </View>

        <ScrollView>
            <View style={[styles.medicineCard, { borderLeftColor: '#007bff' }]}>
                <View style={styles.medicineCardHeader}>
                    <Pill size={24} color="#007bff" />
                    <Text style={styles.medicineCardTag}>Scheduled Today</Text>
                </View>
                <Text style={styles.medicineName}>Amlodipine (5mg)</Text>
                <Text style={styles.medicineInfo}>Take at <Text style={{fontWeight: 'bold', color: '#28a745'}}>11:00 AM</Text></Text>
            </View>
            
            <View style={[styles.medicineCard, { borderLeftColor: '#6f42c1' }]}>
                <View style={styles.medicineCardHeader}>
                    <Pill size={24} color="#6f42c1" />
                    <Text style={styles.medicineCardTag}>Scheduled Daily</Text>
                </View>
                <Text style={styles.medicineName}>Metformin (500mg)</Text>
                <Text style={styles.medicineInfo}>Take with dinner at <Text style={{fontWeight: 'bold'}}>7:00 PM</Text></Text>
            </View>

            <View style={[styles.medicineCard, { borderLeftColor: '#ffc107' }]}>
                <View style={styles.medicineCardHeader}>
                    <Pill size={24} color="#ffc107" />
                    <Text style={styles.medicineCardTag}>As Needed</Text>
                </View>
                <Text style={styles.medicineName}>Acetaminophen (500mg)</Text>
                <Text style={styles.medicineInfo}>Max 2 tablets every 6 hours</Text>
            </View>
        </ScrollView>
    </>
);

// --- Component: Bottom Navigation ---
const BottomNav = ({ active, setActive }) => {
    const NavItem = ({ Icon, label, name, isActive }) => (
        <TouchableOpacity style={styles.navItem} onPress={() => setActive(name)}>
            <Icon size={24} color={isActive ? '#007bff' : '#6B7280'} />
            <Text style={[styles.navLabel, { color: isActive ? '#007bff' : '#6B7280', fontWeight: isActive ? '600' : '400' }]}>{label}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.bottomNav}>
            <NavItem Icon={Home} label="Home" name="Home" isActive={active === 'Home'} />
            <NavItem Icon={Map} label="Map" name="Map" isActive={active === 'Map'} />
            <NavItem Icon={Pill} label="Medicine" name="Medicine" isActive={active === 'Medicine'} />
            <NavItem Icon={MoreHorizontal} label="More" name="More" isActive={active === 'More'} />
        </View>
    );
};

// --- Main App Component ---
export default function App() {
  const [userName] = useState('Mintu');
  const [activeTab, setActiveTab] = useState('Home');

  const handleAcknowledge = () => console.log('Fall Acknowledged!');
  const handleCallEmergency = () => console.log('Calling Emergency Services...');

  const renderContent = () => {
      switch (activeTab) {
          case 'Home':
              return <HomeView onAcknowledge={handleAcknowledge} onCallEmergency={handleCallEmergency} />;
          case 'Map':
              return <MapView />;
          case 'Medicine':
              return <MedicineView />;
          case 'More':
              return (
                  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                      <Text style={styles.viewTitle}>More Options</Text>
                      <Text style={styles.metricCardTitle}>Settings and additional features go here.</Text>
                  </View>
              );
          default:
              return <HomeView onAcknowledge={handleAcknowledge} onCallEmergency={handleCallEmergency} />;
      }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Hello, {userName}</Text>
          <Text style={styles.headerSubtitle}>Jane Doe: <Text style={{fontWeight: 'bold', color: '#28a745'}}>Stable</Text></Text>
        </View>
        {renderContent()}
      </View>
      <BottomNav active={activeTab} setActive={setActiveTab} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 80, // Space for bottom nav
  },
  header: {
    paddingTop: 20,
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#343a40',
  },
  headerSubtitle: {
    fontSize: 18,
    color: '#6c757d',
  },
  viewTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#343a40',
    marginBottom: 24,
  },
  metricCard: {
    width: 180,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    marginRight: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  metricCardTitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  metricCardValue: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  metricCardUnit: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  locationCard: {
    width: 180,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    marginRight: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  locationCardText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginTop: 4,
  },
  locationCardSubText: {
    fontSize: 16,
    color: '#4B5563',
    marginBottom: 12,
  },
  locationCardIcon: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#007bff',
    padding: 8,
    borderRadius: 12,
  },
  alertCard: {
    backgroundColor: '#dc3545',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    elevation: 5,
    shadowColor: '#dc3545',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  alertTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: 1,
  },
  alertTime: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 20,
  },
  alertButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  alertButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  acknowledgeButton: {
    backgroundColor: 'rgba(40, 167, 69, 0.9)',
    marginRight: 8,
  },
  callButton: {
    backgroundColor: 'rgba(255, 123, 0, 0.9)',
    marginLeft: 8,
  },
  alertButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  horizontalScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  medicineReminder: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  medicineName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
  },
  medicineTime: {
    fontSize: 18,
    color: '#4B5563',
    marginLeft: 8,
  },
  mapContainer: {
    height: 300,
    width: '100%',
    backgroundColor: '#e9ecef',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  mapText: {
    fontWeight: '600',
    color: '#495057',
  },
  mapSubText: {
    fontSize: 12,
    color: '#6c757d',
  },
  safeZones: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  safeZonesTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#343a40',
    marginBottom: 8,
  },
  safeZoneItem: {
    color: '#495057',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 12,
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  searchInput: {
    flex: 1,
    backgroundColor: 'transparent',
    color: '#374151',
    fontSize: 16,
  },
  medicineCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  medicineCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  medicineCardTag: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  medicineInfo: {
    fontSize: 18,
    color: '#4B5563',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingVertical: 8,
    paddingBottom: 20, // Extra padding for home bar
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  navItem: {
    alignItems: 'center',
    padding: 8,
  },
  navLabel: {
    fontSize: 12,
    marginTop: 4,
  },
});
