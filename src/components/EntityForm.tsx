import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { 
  Save, 
  X, 
  Edit, 
  Lock, 
  Unlock, 
  Calendar, 
  Clock, 
  User, 
  Building, 
  Mail, 
  Phone,
  MapPin,
  DollarSign,
  FileText,
  Activity,
  History,
  Paperclip,
  Plus,
  Eye,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Info
} from 'lucide-react';

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'date' | 'datetime' | 'currency' | 'lookup' | 'phone' | 'email' | 'url';
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  options?: Array<{ value: string; label: string }>;
  validation?: (value: any) => string | null;
  section?: string;
  column?: 1 | 2; // For layout
}

interface FormSection {
  key: string;
  title: string;
  description?: string;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
}

interface EntityFormProps {
  entityName: string;
  entityId?: string;
  data?: Record<string, any>;
  fields: FormField[];
  sections?: FormSection[];
  tabs?: Array<{
    key: string;
    label: string;
    fields: string[];
    component?: React.ReactNode;
  }>;
  isEditing?: boolean;
  loading?: boolean;
  onSave?: (data: Record<string, any>) => void;
  onCancel?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  showAuditInfo?: boolean;
  relatedEntities?: Array<{
    name: string;
    label: string;
    count: number;
    icon: React.ReactNode;
    onClick: () => void;
  }>;
}

export function EntityForm({
  entityName,
  entityId,
  data = {},
  fields,
  sections = [],
  tabs = [],
  isEditing = false,
  loading = false,
  onSave,
  onCancel,
  onEdit,
  onDelete,
  showAuditInfo = true,
  relatedEntities = []
}: EntityFormProps) {
  const [formData, setFormData] = useState<Record<string, any>>(data);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState(tabs[0]?.key || 'details');

  useEffect(() => {
    setFormData(data);
  }, [data]);

  const handleFieldChange = (fieldName: string, value: any) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
    
    // Clear error when user starts typing
    if (errors[fieldName]) {
      setErrors(prev => ({ ...prev, [fieldName]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    fields.forEach(field => {
      const value = formData[field.name];
      
      // Required field validation
      if (field.required && (!value || value === '')) {
        newErrors[field.name] = `${field.label} is required`;
        return;
      }
      
      // Custom validation
      if (field.validation && value) {
        const error = field.validation(value);
        if (error) {
          newErrors[field.name] = error;
        }
      }
      
      // Type-specific validation
      if (value) {
        switch (field.type) {
          case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
              newErrors[field.name] = 'Please enter a valid email address';
            }
            break;
          case 'phone':
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
              newErrors[field.name] = 'Please enter a valid phone number';
            }
            break;
          case 'url':
            try {
              new URL(value);
            } catch {
              newErrors[field.name] = 'Please enter a valid URL';
            }
            break;
        }
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      onSave?.(formData);
    }
  };

  const renderField = (field: FormField) => {
    const value = formData[field.name];
    const error = errors[field.name];
    const isDisabled = field.disabled || (!isEditing && field.type !== 'lookup');

    const commonProps = {
      id: field.name,
      disabled: isDisabled,
      className: error ? 'border-destructive' : '',
    };

    let fieldComponent: React.ReactNode;

    switch (field.type) {
      case 'textarea':
        fieldComponent = (
          <Textarea
            {...commonProps}
            value={value || ''}
            placeholder={field.placeholder}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            rows={3}
          />
        );
        break;
        
      case 'select':
        fieldComponent = (
          <Select
            value={value || ''}
            onValueChange={(val) => handleFieldChange(field.name, val)}
          >
            <SelectTrigger {...commonProps}>
              <SelectValue placeholder={field.placeholder || `Select ${field.label}`} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
        break;
        
      case 'checkbox':
        fieldComponent = (
          <div className="flex items-center space-x-2">
            <Checkbox
              {...commonProps}
              checked={Boolean(value)}
              onCheckedChange={(checked) => handleFieldChange(field.name, checked)}
            />
            <Label htmlFor={field.name} className="text-sm font-normal">
              {field.label}
            </Label>
          </div>
        );
        break;
        
      case 'date':
        fieldComponent = (
          <Input
            {...commonProps}
            type="date"
            value={value ? new Date(value).toISOString().split('T')[0] : ''}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
          />
        );
        break;
        
      case 'datetime':
        fieldComponent = (
          <Input
            {...commonProps}
            type="datetime-local"
            value={value ? new Date(value).toISOString().slice(0, 16) : ''}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
          />
        );
        break;
        
      case 'currency':
        fieldComponent = (
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              {...commonProps}
              type="number"
              step="0.01"
              className={`pl-9 ${error ? 'border-destructive' : ''}`}
              value={value || ''}
              placeholder={field.placeholder}
              onChange={(e) => handleFieldChange(field.name, parseFloat(e.target.value) || 0)}
            />
          </div>
        );
        break;
        
      case 'lookup':
        fieldComponent = (
          <div className="flex items-center space-x-2">
            <Input
              {...commonProps}
              value={value?.name || value || ''}
              placeholder={field.placeholder}
              readOnly={!isEditing}
            />
            {isEditing && (
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4" />
              </Button>
            )}
          </div>
        );
        break;
        
      case 'phone':
        fieldComponent = (
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              {...commonProps}
              type="tel"
              className={`pl-9 ${error ? 'border-destructive' : ''}`}
              value={value || ''}
              placeholder={field.placeholder}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
            />
          </div>
        );
        break;
        
      case 'email':
        fieldComponent = (
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              {...commonProps}
              type="email"
              className={`pl-9 ${error ? 'border-destructive' : ''}`}
              value={value || ''}
              placeholder={field.placeholder}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
            />
          </div>
        );
        break;
        
      default:
        fieldComponent = (
          <Input
            {...commonProps}
            value={value || ''}
            placeholder={field.placeholder}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
          />
        );
    }

    if (field.type === 'checkbox') {
      return (
        <div className="space-y-1">
          {fieldComponent}
          {error && (
            <p className="text-sm text-destructive flex items-center">
              <AlertCircle className="h-3 w-3 mr-1" />
              {error}
            </p>
          )}
        </div>
      );
    }

    return (
      <div className="space-y-2">
        <Label htmlFor={field.name} className="flex items-center space-x-1">
          <span>{field.label}</span>
          {field.required && <span className="text-destructive">*</span>}
          {field.disabled && <Lock className="h-3 w-3 text-muted-foreground" />}
        </Label>
        {fieldComponent}
        {error && (
          <p className="text-sm text-destructive flex items-center">
            <AlertCircle className="h-3 w-3 mr-1" />
            {error}
          </p>
        )}
      </div>
    );
  };

  const renderSection = (section: FormSection, fieldsInSection: FormField[]) => {
    const isCollapsed = collapsedSections.has(section.key);
    
    return (
      <Card key={section.key} className="mb-4">
        <CardHeader 
          className={section.collapsible ? 'cursor-pointer' : ''}
          onClick={() => {
            if (section.collapsible) {
              setCollapsedSections(prev => {
                const next = new Set(prev);
                if (next.has(section.key)) {
                  next.delete(section.key);
                } else {
                  next.add(section.key);
                }
                return next;
              });
            }
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">{section.title}</CardTitle>
              {section.description && (
                <CardDescription>{section.description}</CardDescription>
              )}
            </div>
            {section.collapsible && (
              <Button variant="ghost" size="sm">
                {isCollapsed ? <Plus className="h-4 w-4" /> : <X className="h-4 w-4" />}
              </Button>
            )}
          </div>
        </CardHeader>
        
        {!isCollapsed && (
          <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {fieldsInSection.map(field => (
              <div key={field.name} className={field.column === 1 ? 'lg:col-span-2' : ''}>
                {renderField(field)}
              </div>
            ))}
          </CardContent>
        )}
      </Card>
    );
  };

  const detailsTab = (
    <div className="space-y-4">
      {sections.length > 0 ? (
        sections.map(section => {
          const fieldsInSection = fields.filter(field => field.section === section.key);
          return renderSection(section, fieldsInSection);
        })
      ) : (
        <Card>
          <CardContent className="pt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
            {fields.map(field => (
              <div key={field.name} className={field.column === 1 ? 'lg:col-span-2' : ''}>
                {renderField(field)}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Form Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-semibold">
              {entityId ? `${entityName} Details` : `New ${entityName}`}
            </h2>
            {formData.status && (
              <Badge variant={getStatusVariant(formData.status)}>
                {formData.status}
              </Badge>
            )}
          </div>
          {entityId && (
            <p className="text-sm text-muted-foreground">
              ID: {entityId} • Created: {formData.createdon ? new Date(formData.createdon).toLocaleDateString() : 'Unknown'}
            </p>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          {!isEditing && entityId && (
            <Button onClick={onEdit} className="bg-primary hover:bg-primary/90">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
          )}
          {isEditing && (
            <>
              <Button variant="outline" onClick={onCancel}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSave} className="bg-primary hover:bg-primary/90" disabled={loading}>
                <Save className="h-4 w-4 mr-2" />
                {loading ? 'Saving...' : 'Save'}
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Form Content */}
      {tabs.length > 0 ? (
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="details">Details</TabsTrigger>
            {tabs.map(tab => (
              <TabsTrigger key={tab.key} value={tab.key}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          
          <TabsContent value="details" className="space-y-4">
            {detailsTab}
          </TabsContent>
          
          {tabs.map(tab => (
            <TabsContent key={tab.key} value={tab.key} className="space-y-4">
              {tab.component || (
                <Card>
                  <CardContent className="pt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {fields.filter(field => tab.fields.includes(field.name)).map(field => (
                      <div key={field.name} className={field.column === 1 ? 'lg:col-span-2' : ''}>
                        {renderField(field)}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        detailsTab
      )}

      {/* Related Entities */}
      {relatedEntities.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Related</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedEntities.map(entity => (
                <Button
                  key={entity.name}
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={entity.onClick}
                >
                  {entity.icon}
                  <div className="text-center">
                    <div className="font-medium text-sm">{entity.label}</div>
                    <div className="text-xs text-muted-foreground">{entity.count} records</div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Audit Information */}
      {showAuditInfo && entityId && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center">
              <History className="h-4 w-4 mr-2" />
              Audit Information
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <Label className="text-muted-foreground">Created On</Label>
              <p className="flex items-center mt-1">
                <Calendar className="h-3 w-3 mr-1" />
                {formData.createdon ? new Date(formData.createdon).toLocaleDateString() : '-'}
              </p>
            </div>
            <div>
              <Label className="text-muted-foreground">Created By</Label>
              <p className="flex items-center mt-1">
                <User className="h-3 w-3 mr-1" />
                {formData.createdby?.name || '-'}
              </p>
            </div>
            <div>
              <Label className="text-muted-foreground">Modified On</Label>
              <p className="flex items-center mt-1">
                <Clock className="h-3 w-3 mr-1" />
                {formData.modifiedon ? new Date(formData.modifiedon).toLocaleDateString() : '-'}
              </p>
            </div>
            <div>
              <Label className="text-muted-foreground">Modified By</Label>
              <p className="flex items-center mt-1">
                <User className="h-3 w-3 mr-1" />
                {formData.modifiedby?.name || '-'}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
  const statusLower = String(status || '').toLowerCase();
  if (statusLower.includes('active') || statusLower.includes('open')) return 'default';
  if (statusLower.includes('closed') || statusLower.includes('completed')) return 'secondary';
  if (statusLower.includes('cancelled') || statusLower.includes('inactive')) return 'destructive';
  return 'outline';
};