import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db.js';

class Payment extends Model {}

Payment.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    leaseId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'leases',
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
    landlordId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Payment amount is required'
        },
        min: 0
      }
    },
    paymentType: {
      type: DataTypes.ENUM('rent', 'deposit', 'late_fee', 'maintenance', 'other'),
      defaultValue: 'rent'
    },
    paymentMethod: {
      type: DataTypes.ENUM('cash', 'check', 'credit_card', 'debit_card', 'bank_transfer', 'stripe'),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed', 'refunded'),
      defaultValue: 'pending'
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    paidDate: DataTypes.DATE,
    stripePaymentId: DataTypes.STRING(255),
    stripePaymentIntent: DataTypes.STRING(255),
    transactionId: DataTypes.STRING(255),
    receipt: DataTypes.STRING(500),
    notes: DataTypes.TEXT,
    lateFee: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    isLate: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  },
  {
    sequelize,
    modelName: 'Payment',
    tableName: 'payments',
    timestamps: true,
    hooks: {
      // Mark as late if not paid by due date
      beforeSave: (payment) => {
        if (payment.status !== 'completed' && new Date() > payment.dueDate) {
          payment.isLate = true;
        }
      }
    },
    indexes: [
      {
        fields: ['tenantId', 'status']
      },
      {
        fields: ['landlordId', 'dueDate']
      },
      {
        fields: ['leaseId']
      }
    ]
  }
);

export default Payment;
