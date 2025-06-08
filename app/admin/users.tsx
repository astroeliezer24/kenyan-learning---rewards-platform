import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  TextInput,
  ActivityIndicator,
  Alert
} from 'react-native';
import { Search, Filter, User, ChevronRight, Edit, Trash } from 'lucide-react-native';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';
import { User as UserType } from '@/types';

// Mock users data
const mockUsers: UserType[] = [
  {
    id: "user-123",
    name: "John Doe",
    email: "john@example.com",
    phone: "+254712345678",
    level: 2,
    points: 350,
    referralCode: "JOHN123",
    isAdmin: false,
    balance: 500,
    completedLessons: ["lesson-1", "lesson-2", "lesson-3"],
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "user-456",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+254723456789",
    level: 1,
    points: 150,
    referralCode: "JANE456",
    isAdmin: false,
    balance: 200,
    completedLessons: ["lesson-1"],
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "user-789",
    name: "Bob Johnson",
    email: "bob@example.com",
    phone: "+254734567890",
    level: 3,
    points: 750,
    referralCode: "BOB789",
    isAdmin: false,
    balance: 1200,
    completedLessons: ["lesson-1", "lesson-2", "lesson-3", "lesson-4", "lesson-5"],
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "admin-001",
    name: "Admin User",
    email: "admin@example.com",
    phone: "+254745678901",
    level: 5,
    points: 1000,
    referralCode: "ADMIN001",
    isAdmin: true,
    balance: 0,
    completedLessons: [],
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export default function ManageUsers() {
  const [users, setUsers] = useState<UserType[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<UserType[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setUsers(mockUsers);
      setFilteredUsers(mockUsers);
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredUsers(users);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = users.filter(
        user => 
          user.name.toLowerCase().includes(query) || 
          user.email.toLowerCase().includes(query) ||
          user.phone.includes(query) ||
          user.referralCode.toLowerCase().includes(query)
      );
      setFilteredUsers(filtered);
    }
  }, [searchQuery, users]);
  
  const handleEditUser = (user: UserType) => {
    Alert.alert(
      "Edit User",
      `Edit ${user.name}'s information`,
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Edit",
          onPress: () => console.log("Edit user:", user.id)
        }
      ]
    );
  };
  
  const handleDeleteUser = (user: UserType) => {
    Alert.alert(
      "Delete User",
      `Are you sure you want to delete ${user.name}?`,
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Delete",
          onPress: () => {
            // Simulate deletion
            const updatedUsers = users.filter(u => u.id !== user.id);
            setUsers(updatedUsers);
            setFilteredUsers(updatedUsers);
            Alert.alert("Success", "User deleted successfully");
          },
          style: "destructive"
        }
      ]
    );
  };
  
  const renderUserItem = ({ item }: { item: UserType }) => (
    <View style={styles.userItem}>
      <View style={styles.userInfo}>
        <View style={styles.userIconContainer}>
          <User size={20} color={colors.adminPrimary} />
        </View>
        <View style={styles.userDetails}>
          <Text style={styles.userName}>{item.name}</Text>
          <Text style={styles.userEmail}>{item.email}</Text>
          <View style={styles.userMeta}>
            <Text style={styles.userMetaItem}>Level {item.level}</Text>
            <Text style={styles.userMetaItem}>{item.balance} KES</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.userActions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleEditUser(item)}
        >
          <Edit size={18} color={colors.adminPrimary} />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleDeleteUser(item)}
        >
          <Trash size={18} color={colors.error} />
        </TouchableOpacity>
      </View>
    </View>
  );
  
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.adminPrimary} />
        <Text style={styles.loadingText}>Loading users...</Text>
      </View>
    );
  }
  
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color={colors.adminTextLight} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search users..."
            placeholderTextColor={colors.adminTextLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color={colors.adminPrimary} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{users.length}</Text>
          <Text style={styles.statLabel}>Total Users</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {users.filter(user => user.level > 1).length}
          </Text>
          <Text style={styles.statLabel}>Advanced Users</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {users.filter(user => user.isAdmin).length}
          </Text>
          <Text style={styles.statLabel}>Admins</Text>
        </View>
      </View>
      
      <FlatList
        data={filteredUsers}
        renderItem={renderUserItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No users found</Text>
          </View>
        }
      />
      
      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>Add New User</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.adminBackground,
    padding: theme.spacing.md,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.adminBackground,
  },
  loadingText: {
    marginTop: theme.spacing.md,
    color: colors.adminPrimary,
    fontSize: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    marginRight: theme.spacing.sm,
  },
  searchIcon: {
    marginRight: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    height: 48,
    color: colors.adminText,
    fontSize: 16,
  },
  filterButton: {
    width: 48,
    height: 48,
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.adminText,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.adminTextLight,
  },
  listContent: {
    paddingBottom: theme.spacing.md,
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.adminCard,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  userInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  userIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(74, 111, 165, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.adminText,
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 14,
    color: colors.adminTextLight,
    marginBottom: 4,
  },
  userMeta: {
    flexDirection: 'row',
  },
  userMetaItem: {
    fontSize: 12,
    color: colors.adminTextLight,
    backgroundColor: 'rgba(74, 111, 165, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    marginRight: 8,
  },
  userActions: {
    flexDirection: 'row',
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(74, 111, 165, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  emptyContainer: {
    padding: theme.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: colors.adminTextLight,
  },
  addButton: {
    backgroundColor: colors.adminPrimary,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});