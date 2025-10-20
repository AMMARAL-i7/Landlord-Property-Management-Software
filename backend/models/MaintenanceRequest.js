import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db.js';

class MaintenanceRequest extends Model {}

MaintenanceRequest.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    propertyId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'properties',
        key: 'id'
      }
    },
    unitNumber: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    tenantId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    landlordId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Request title is required'
        }
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Description is required'
        }
      }
    },
    category: {
      type: DataTypes.ENUM('plumbing', 'electrical', 'hvac', 'appliance', 'structural', 'pest_control', 'other'),
      allowNull: false
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'emergency'),
      defaultValue: 'medium'
    },
    status: {
      type: DataTypes.ENUM('submitted', 'in_progress', 'scheduled', 'completed', 'cancelled'),
      defaultValue: 'submitted'
    },
    images: {
      type: DataTypes.JSON,
      defaultValue: []
    },
    accessInstructions: DataTypes.TEXT,
    preferredScheduleDate: DataTypes.DATE,
    preferredTimeSlot: DataTypes.STRING(100),
    assignedToName: DataTypes.STRING(255),
    assignedToPhone: DataTypes.STRING(20),
    assignedToEmail: DataTypes.STRING(255),
    scheduledDate: DataTypes.DATE,
    completedDate: DataTypes.DATE,
    estimatedCost: DataTypes.DECIMAL(10, 2),
    actualCost: DataTypes.DECIMAL(10, 2),
    notes: {
      type: DataTypes.JSON,
      defaultValue: []
    },
    tenantSigned: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    tenantSignedAt: DataTypes.DATE,
    tenantSignature: DataTypes.TEXT
  },
  {
    sequelize,
    modelName: 'MaintenanceRequest',
    tableName: 'maintenance_requests',
    timestamps: true,
    indexes: [
      {
        fields: ['tenantId', 'status']
      },
      {
        fields: ['landlordId', 'status', 'priority']
      },
      {
        fields: ['propertyId']
      }
    ]
  }
);

export default MaintenanceRequest;
