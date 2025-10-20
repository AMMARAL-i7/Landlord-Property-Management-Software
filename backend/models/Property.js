import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db.js';

class Property extends Model {}

Property.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    ownerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Property name is required'
        }
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Property description is required'
        }
      }
    },
    propertyType: {
      type: DataTypes.ENUM('apartment', 'house', 'condo', 'townhouse', 'commercial', 'other'),
      allowNull: false
    },
    street: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    city: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    state: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    zipCode: {
      type: DataTypes.STRING(20),
      allowNull: false
    },
    country: {
      type: DataTypes.STRING(100),
      defaultValue: 'USA'
    },
    amenities: {
      type: DataTypes.JSON,
      defaultValue: []
    },
    images: {
      type: DataTypes.JSON,
      defaultValue: []
    },
    parkingSpaces: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    petAllowed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    petDeposit: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    petRestrictions: DataTypes.TEXT,
    utilitiesIncluded: {
      type: DataTypes.JSON,
      defaultValue: []
    },
    utilitiesTenantResponsible: {
      type: DataTypes.JSON,
      defaultValue: []
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  },
  {
    sequelize,
    modelName: 'Property',
    tableName: 'properties',
    timestamps: true,
    indexes: [
      {
        fields: ['city', 'state']
      },
      {
        fields: ['ownerId']
      }
    ]
  }
);

// Property Units Model (separate table for units)
class PropertyUnit extends Model {}

PropertyUnit.init(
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
    bedrooms: DataTypes.INTEGER,
    bathrooms: DataTypes.DECIMAL(3, 1),
    sqft: DataTypes.INTEGER,
    rent: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    deposit: DataTypes.DECIMAL(10, 2),
    isAvailable: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    currentTenantId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    amenities: {
      type: DataTypes.JSON,
      defaultValue: []
    },
    images: {
      type: DataTypes.JSON,
      defaultValue: []
    }
  },
  {
    sequelize,
    modelName: 'PropertyUnit',
    tableName: 'property_units',
    timestamps: true,
    indexes: [
      {
        fields: ['propertyId']
      },
      {
        fields: ['isAvailable']
      }
    ]
  }
);

// Define associations
Property.hasMany(PropertyUnit, {
  foreignKey: 'propertyId',
  as: 'units',
  onDelete: 'CASCADE'
});

PropertyUnit.belongsTo(Property, {
  foreignKey: 'propertyId',
  as: 'property'
});

export { Property, PropertyUnit };
export default Property;
