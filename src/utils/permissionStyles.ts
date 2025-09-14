export interface PermissionStyle {
  color: string;
  bgColor: string;
  borderColor: string;
  iconColor: string;
}

export const getPermissionStyle = (permissionName: string): PermissionStyle => {
  const normalizedName = permissionName.toLowerCase();
  
  switch (normalizedName) {
    case 'Dev':
      return {
        color: 'text-amber-900',
        bgColor: 'bg-amber-100',
        borderColor: 'border-amber-300',
        iconColor: 'text-amber-600'
      };
       
    case 'Admin':
      return {
        color: 'text-purple-900',
        bgColor: 'bg-purple-100',
        borderColor: 'border-purple-300',
        iconColor: 'text-purple-600'
      };
    
    
    case 'Pro':
      return {
        color: 'text-indigo-900',
        bgColor: 'bg-indigo-100',
        borderColor: 'border-indigo-300',
        iconColor: 'text-indigo-600'
      };
   
    case 'Frre':
    default:
      return {
        color: 'text-gray-900',
        bgColor: 'bg-gray-100',
        borderColor: 'border-gray-300',
        iconColor: 'text-gray-600'
      };
  }
};