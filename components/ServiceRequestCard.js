import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';

/**
 * ServiceRequestCard - Reusable component for displaying service request information
 */
const ServiceRequestCard = ({ 
  serviceRequest, 
  onViewTechnician, 
  onPress 
}) => {
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return '#FFA500';
      case 'assigned': return '#2196F3';
      case 'in progress': return '#FF9800';
      case 'en route': return '#9C27B0';
      case 'completed': return '#4CAF50';
      case 'rejected': return '#F44336';
      default: return '#757575';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown Date';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (err) {
      return 'Invalid Date';
    }
  };

  const handleCardPress = () => {
    if (onPress) {
      onPress(serviceRequest);
    }
  };

  const handleEyePress = (e) => {
    e.stopPropagation(); // Prevent card press when eye button is pressed
    if (onViewTechnician) {
      onViewTechnician(serviceRequest);
    }
  };

  return (
    <TouchableOpacity 
      style={styles.serviceCard}
      onPress={handleCardPress}
      activeOpacity={0.7}
    >
      <View style={styles.serviceHeader}>
        <View style={styles.serviceInfo}>
          <Text style={styles.serviceBrand}>
            {serviceRequest.brand || 'Unknown Brand'}
          </Text>
          <Text style={styles.serviceModel}>
            {serviceRequest.model || 'Unknown Model'}
          </Text>
          <Text style={styles.serviceDate}>
            {formatDate(serviceRequest.createdAt)}
          </Text>
        </View>
        
        <View style={styles.serviceActions}>
          <View style={[
            styles.statusBadge, 
            { backgroundColor: getStatusColor(serviceRequest.status) }
          ]}>
            <Text style={styles.statusText}>
              {serviceRequest.status || 'Unknown'}
            </Text>
          </View>
          
          {/* Always show eye button for viewing details */}
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={handleEyePress}
          >
            <Feather name="eye" size={20} color="#FFFFFF" />
            <Text style={styles.eyeButtonText}>VIEW</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.serviceDetails}>
        <View style={styles.addressContainer}>
          <Feather name="map-pin" size={14} color="#666" />
          <Text style={styles.serviceAddress}>
            {serviceRequest.address || 'No address provided'}
          </Text>
        </View>
        
        {serviceRequest.technician ? (
          <View style={styles.technicianStatus}>
            <Feather name="user" size={14} color="#4CAF50" />
            <Text style={styles.technicianAssigned}>
              Technician Assigned
            </Text>
          </View>
        ) : (
          <View style={styles.technicianStatus}>
            <Feather name="clock" size={14} color="#FFA500" />
            <Text style={styles.noTechnician}>
              Technician not assigned yet
            </Text>
          </View>
        )}

        {serviceRequest.scheduledDate && (
          <View style={styles.scheduledInfo}>
            <Feather name="calendar" size={14} color="#666" />
            <Text style={styles.scheduledText}>
              Scheduled: {formatDate(serviceRequest.scheduledDate)}
            </Text>
          </View>
        )}

        {serviceRequest.description && (
          <View style={styles.descriptionContainer}>
            <Text style={styles.description} numberOfLines={2}>
              {serviceRequest.description}
            </Text>
          </View>
        )}
      </View>

      {/* Progress indicator for active services */}
      {['assigned', 'in progress', 'en route'].includes(serviceRequest.status?.toLowerCase()) && (
        <View style={styles.activeIndicator}>
          <View style={styles.pulseCircle} />
          <Text style={styles.activeText}>Service in progress</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  serviceCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderLeftWidth: 4,
    borderLeftColor: '#e0e0e0',
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  serviceInfo: {
    flex: 1,
    marginRight: 12,
  },
  serviceBrand: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  serviceModel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  serviceDate: {
    fontSize: 14,
    color: '#999',
  },
  serviceActions: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  eyeButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#FF0000',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 60,
    minHeight: 40,
    borderWidth: 2,
    borderColor: '#000000',
  },
  eyeButtonText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: 2,
  },
  serviceDetails: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  serviceAddress: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
    flex: 1,
    lineHeight: 20,
  },
  technicianStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  technicianAssigned: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '500',
    marginLeft: 6,
  },
  noTechnician: {
    fontSize: 14,
    color: '#FFA500',
    fontWeight: '500',
    marginLeft: 6,
  },
  scheduledInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  scheduledText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 6,
  },
  descriptionContainer: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f5f5f5',
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    fontStyle: 'italic',
  },
  activeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e8f5e8',
  },
  pulseCircle: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
    marginRight: 8,
  },
  activeText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
});

export default ServiceRequestCard;