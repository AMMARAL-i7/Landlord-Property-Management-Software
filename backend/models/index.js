import User from './User.js';
import { Property, PropertyUnit } from './Property.js';
import Lease from './Lease.js';
import Payment from './Payment.js';
import MaintenanceRequest from './MaintenanceRequest.js';

// User -> Property (One landlord has many properties)
User.hasMany(Property, {
  foreignKey: 'ownerId',
  as: 'properties',
  onDelete: 'CASCADE'
});

Property.belongsTo(User, {
  foreignKey: 'ownerId',
  as: 'owner'
});

// Property -> PropertyUnit (One property has many units)
// Already defined in Property.js

// User -> Lease (One tenant/landlord has many leases)
User.hasMany(Lease, {
  foreignKey: 'tenantId',
  as: 'tenantLeases'
});

User.hasMany(Lease, {
  foreignKey: 'landlordId',
  as: 'landlordLeases'
});

Lease.belongsTo(User, {
  foreignKey: 'tenantId',
  as: 'tenant'
});

Lease.belongsTo(User, {
  foreignKey: 'landlordId',
  as: 'landlord'
});

// Property -> Lease
Property.hasMany(Lease, {
  foreignKey: 'propertyId',
  as: 'leases'
});

Lease.belongsTo(Property, {
  foreignKey: 'propertyId',
  as: 'property'
});

// Lease -> Payment
Lease.hasMany(Payment, {
  foreignKey: 'leaseId',
  as: 'payments'
});

Payment.belongsTo(Lease, {
  foreignKey: 'leaseId',
  as: 'lease'
});

// User -> Payment
User.hasMany(Payment, {
  foreignKey: 'tenantId',
  as: 'tenantPayments'
});

User.hasMany(Payment, {
  foreignKey: 'landlordId',
  as: 'landlordPayments'
});

Payment.belongsTo(User, {
  foreignKey: 'tenantId',
  as: 'tenant'
});

Payment.belongsTo(User, {
  foreignKey: 'landlordId',
  as: 'landlord'
});

// Property -> MaintenanceRequest
Property.hasMany(MaintenanceRequest, {
  foreignKey: 'propertyId',
  as: 'maintenanceRequests'
});

MaintenanceRequest.belongsTo(Property, {
  foreignKey: 'propertyId',
  as: 'property'
});

// User -> MaintenanceRequest
User.hasMany(MaintenanceRequest, {
  foreignKey: 'tenantId',
  as: 'tenantMaintenanceRequests'
});

User.hasMany(MaintenanceRequest, {
  foreignKey: 'landlordId',
  as: 'landlordMaintenanceRequests'
});

MaintenanceRequest.belongsTo(User, {
  foreignKey: 'tenantId',
  as: 'tenant'
});

MaintenanceRequest.belongsTo(User, {
  foreignKey: 'landlordId',
  as: 'landlord'
});

export {
  User,
  Property,
  PropertyUnit,
  Lease,
  Payment,
  MaintenanceRequest
};
