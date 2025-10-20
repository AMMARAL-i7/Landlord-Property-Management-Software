import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db.js';

class Lease extends Model {
  // Virtual field for lease duration in months
  get duration() {
    if (this.startDate && this.endDate) {
      return Math.ceil((this.endDate - this.startDate) / (1000 * 60 * 60 * 24 * 30));
    }
    return null;
  }
}

Lease.init(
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
    landlordId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    tenantId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Lease start date is required'
        }
      }
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Lease end date is required'
        }
      }
    },
    rentAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Rent amount is required'
        },
        min: 0
      }
    },
    depositAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    },
    paymentDueDay: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
      validate: {
        min: 1,
        max: 31
      }
    },
    paymentFrequency: {
      type: DataTypes.ENUM('monthly', 'quarterly', 'yearly'),
      defaultValue: 'monthly'
    },
    status: {
      type: DataTypes.ENUM('draft', 'pending', 'active', 'expired', 'terminated'),
      defaultValue: 'draft'
    },
    terms: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    specialConditions: DataTypes.TEXT,
    lateFeeAmount: DataTypes.DECIMAL(10, 2),
    lateFeeGracePeriod: {
      type: DataTypes.INTEGER,
      defaultValue: 5
    },
    landlordSigned: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    landlordSignedAt: DataTypes.DATE,
    landlordSignature: DataTypes.TEXT,
    tenantSigned: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    tenantSignedAt: DataTypes.DATE,
    tenantSignature: DataTypes.TEXT,
    documents: {
      type: DataTypes.JSON,
      defaultValue: []
    },
    renewalOption: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    autoRenew: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  },
  {
    sequelize,
    modelName: 'Lease',
    tableName: 'leases',
    timestamps: true,
    indexes: [
      {
        fields: ['tenantId', 'status']
      },
      {
        fields: ['landlordId', 'status']
      },
      {
        fields: ['propertyId']
      }
    ]
  }
);

export default Lease;
