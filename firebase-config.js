// =====================================================================
//  Firebase Configuration
// =====================================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { 
  getFirestore, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc,
  collection, 
  query, 
  where, 
  getDocs,
  addDoc,
  deleteDoc,
  orderBy,
  onSnapshot,
  serverTimestamp,
  Timestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { 
  getStorage, 
  ref, 
  uploadBytes, 
  getDownloadURL,
  deleteObject
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCIYnEpn5KieNUHN5hWgPiQdhK_Dz4_sj8",
  authDomain: "campushr-4cb27.firebaseapp.com",
  projectId: "campushr-4cb27",
  storageBucket: "campushr-4cb27.firebasestorage.app",
  messagingSenderId: "1098104489018",
  appId: "1:1098104489018:web:9d00ff363b9c3faaf1e103",
  measurementId: "G-QWD27HSHRF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

console.log('[Firebase] Initialized successfully');

// =====================================================================
//  Authentication Functions
// =====================================================================

/**
 * Sign in user with email and password
 * @param {string} email 
 * @param {string} password 
 * @returns {Promise<{success: boolean, user?: object, error?: string}>}
 */
export async function loginUser(email, password) {
  console.log('[Firebase] Attempting login for:', email);
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    console.log('[Firebase] Login successful:', user.uid);
    
    // Get user data from Firestore
    const userData = await getUserData(user.uid);
    if (!userData) {
      console.log('[Firebase] User data not found in Firestore');
      return { 
        success: false, 
        error: 'user_not_found',
        errorMessage: 'لم يتم العثور على بيانات المستخدم'
      };
    }
    
    console.log('[Firebase] User data retrieved:', userData);
    return { 
      success: true, 
      user: {
        uid: user.uid,
        email: user.email,
        ...userData
      }
    };
  } catch (error) {
    console.error('[Firebase] Login error:', error.code, error.message);
    let errorMessage = '';
    switch (error.code) {
      case 'auth/user-not-found':
        errorMessage = 'البريد الإلكتروني غير مسجل';
        break;
      case 'auth/wrong-password':
        errorMessage = 'كلمة المرور غير صحيحة';
        break;
      case 'auth/invalid-email':
        errorMessage = 'البريد الإلكتروني غير صالح';
        break;
      case 'auth/too-many-requests':
        errorMessage = 'تم تجاوز عدد المحاولات، حاول لاحقاً';
        break;
      case 'auth/invalid-credential':
        errorMessage = 'البريد الإلكتروني أو كلمة المرور غير صحيحة';
        break;
      default:
        errorMessage = 'حدث خطأ في تسجيل الدخول: ' + error.message;
    }
    return { success: false, error: error.code, errorMessage };
  }
}

/**
 * Sign out current user
 */
export async function logoutUser() {
  console.log('[Firebase] Logging out user');
  try {
    await signOut(auth);
    console.log('[Firebase] Logout successful');
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Logout error:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get current authenticated user
 */
export function getCurrentUser() {
  return auth.currentUser;
}

/**
 * Listen to auth state changes
 * @param {Function} callback 
 */
export function onAuthChange(callback) {
  return onAuthStateChanged(auth, callback);
}

// =====================================================================
//  Firestore User Functions
// =====================================================================

/**
 * Get user data from Firestore
 * @param {string} uid 
 */
export async function getUserData(uid) {
  console.log('[Firebase] Getting user data for:', uid);
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      return userDoc.data();
    }
    return null;
  } catch (error) {
    console.error('[Firebase] Error getting user data:', error);
    return null;
  }
}

/**
 * Update user data in Firestore
 * @param {string} uid 
 * @param {object} data 
 */
export async function updateUserData(uid, data) {
  console.log('[Firebase] Updating user data:', uid, data);
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...data,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error updating user data:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Create new user in Firestore
 * @param {string} uid 
 * @param {object} userData 
 */
export async function createUserData(uid, userData) {
  console.log('[Firebase] Creating user data:', uid);
  try {
    await setDoc(doc(db, 'users', uid), {
      ...userData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error creating user data:', error);
    return { success: false, error: error.message };
  }
}

// =====================================================================
//  Requests Functions
// =====================================================================

/**
 * Add a new request
 */
export async function addRequest(requestData) {
  console.log('[Firebase] Adding request:', requestData);
  try {
    const docRef = await addDoc(collection(db, 'requests'), {
      ...requestData,
      status: 'pending',
      createdAt: serverTimestamp()
    });
    console.log('[Firebase] Request added with ID:', docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('[Firebase] Error adding request:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get requests for a user
 */
export async function getUserRequests(userId) {
  console.log('[Firebase] Getting requests for user:', userId);
  try {
    const q = query(
      collection(db, 'requests'), 
      where('userId', '==', userId)
    );
    const snapshot = await getDocs(q);
    const requests = [];
    snapshot.forEach(doc => {
      requests.push({ id: doc.id, ...doc.data() });
    });
    // Sort client-side to avoid needing composite index
    requests.sort((a, b) => {
      const ta = a.createdAt?.seconds || 0;
      const tb = b.createdAt?.seconds || 0;
      return tb - ta;
    });
    return requests;
  } catch (error) {
    console.error('[Firebase] Error getting user requests:', error);
    return [];
  }
}

/**
 * Get all requests (for admin)
 */
export async function getAllRequests(filterService = null) {
  console.log('[Firebase] Getting all requests, filter:', filterService);
  try {
    let q;
    if (filterService && filterService !== 'all') {
      q = query(
        collection(db, 'requests'),
        where('userService', '==', filterService)
      );
    } else {
      q = query(collection(db, 'requests'));
    }
    const snapshot = await getDocs(q);
    const requests = [];
    snapshot.forEach(doc => {
      requests.push({ id: doc.id, ...doc.data() });
    });
    requests.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
    return requests;
  } catch (error) {
    console.error('[Firebase] Error getting all requests:', error);
    return [];
  }
}

/**
 * Update request status
 */
export async function updateRequestStatus(requestId, status) {
  console.log('[Firebase] Updating request status:', requestId, status);
  try {
    await updateDoc(doc(db, 'requests', requestId), {
      status,
      processedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error updating request:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Archive a request
 */
export async function archiveRequest(requestId) {
  console.log('[Firebase] Archiving request:', requestId);
  try {
    // Get the request data
    const requestDoc = await getDoc(doc(db, 'requests', requestId));
    if (!requestDoc.exists()) {
      return { success: false, error: 'Request not found' };
    }
    
    // Add to archive collection
    await addDoc(collection(db, 'archive'), {
      ...requestDoc.data(),
      originalId: requestId,
      archivedAt: serverTimestamp()
    });
    
    // Delete from requests
    await deleteDoc(doc(db, 'requests', requestId));
    
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error archiving request:', error);
    return { success: false, error: error.message };
  }
}

// =====================================================================
//  Attendance Functions
// =====================================================================

/**
 * Auto-detect and record attendance (check-in or check-out) from QR scan
 */
export async function recordQRAttendance(userId, qrData = null) {
  console.log('[Firebase] Recording QR attendance for:', userId);
  try {
    const today = new Date().toISOString().split('T')[0];
    const attendanceRef = doc(db, 'attendance', `${userId}_${today}`);
    const existingDoc = await getDoc(attendanceRef);
    const now = new Date();
    const timeString = now.toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' });

    if (!existingDoc.exists()) {
      // First scan today: check-in
      const workStartTime = new Date(`${today}T08:00:00`);
      const lateMinutes = Math.max(0, Math.floor((now - workStartTime) / (1000 * 60)));
      await setDoc(attendanceRef, {
        userId,
        date: today,
        checkIn: timeString,
        checkOut: null,
        workDuration: null,
        lateMinutes,
        qrData,
        createdAt: serverTimestamp()
      });
      return { success: true, type: 'in', time: timeString };
    } else {
      const data = existingDoc.data();
      if (!data.checkOut) {
        // Second scan: check-out
        const checkInParts = (data.checkIn || '08:00').split(':');
        const checkInTime = new Date(`${today}T${checkInParts[0].padStart(2,'0')}:${(checkInParts[1]||'00').padStart(2,'0')}:00`);
        const workDuration = Math.max(0, Math.floor((now - checkInTime) / (1000 * 60)));
        await updateDoc(attendanceRef, {
          checkOut: timeString,
          workDuration,
          updatedAt: serverTimestamp()
        });
        return { success: true, type: 'out', time: timeString, workDuration };
      } else {
        return { success: false, error: 'already_complete', checkIn: data.checkIn, checkOut: data.checkOut };
      }
    }
  } catch (error) {
    console.error('[Firebase] Error recording QR attendance:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Record attendance (check-in or check-out)
 */
export async function recordAttendance(userId, type, qrData = null) {
  console.log('[Firebase] Recording attendance:', userId, type);
  try {
    const today = new Date().toISOString().split('T')[0];
    const attendanceRef = doc(db, 'attendance', `${userId}_${today}`);
    const existingDoc = await getDoc(attendanceRef);
    
    const now = new Date();
    const timeString = now.toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' });
    
    if (existingDoc.exists()) {
      // Update existing record (check-out)
      const data = existingDoc.data();
      if (type === 'out' && !data.checkOut) {
        const checkInTime = data.checkIn ? new Date(`${today}T${data.checkIn}`) : now;
        const workDuration = Math.floor((now - checkInTime) / (1000 * 60)); // in minutes
        
        await updateDoc(attendanceRef, {
          checkOut: timeString,
          workDuration,
          updatedAt: serverTimestamp()
        });
      }
    } else {
      // Create new record (check-in)
      const workStartTime = new Date(`${today}T08:00:00`);
      const lateMinutes = Math.max(0, Math.floor((now - workStartTime) / (1000 * 60)));
      
      await setDoc(attendanceRef, {
        userId,
        date: today,
        checkIn: timeString,
        checkOut: null,
        workDuration: null,
        lateMinutes,
        qrData,
        createdAt: serverTimestamp()
      });
    }
    
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error recording attendance:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get attendance records for a user
 */
export async function getUserAttendance(userId, startDate = null, endDate = null) {
  console.log('[Firebase] Getting attendance for user:', userId);
  try {
    let q = query(
      collection(db, 'attendance'),
      where('userId', '==', userId),
      orderBy('date', 'desc')
    );
    
    const snapshot = await getDocs(q);
    const records = [];
    snapshot.forEach(doc => {
      records.push({ id: doc.id, ...doc.data() });
    });
    return records;
  } catch (error) {
    console.error('[Firebase] Error getting attendance:', error);
    return [];
  }
}

/**
 * Get all attendance records (for admin)
 */
export async function getAllAttendance(filterDate = null, filterService = null) {
  console.log('[Firebase] Getting all attendance');
  try {
    let q = query(collection(db, 'attendance'), orderBy('date', 'desc'));
    
    const snapshot = await getDocs(q);
    const records = [];
    snapshot.forEach(doc => {
      records.push({ id: doc.id, ...doc.data() });
    });
    return records;
  } catch (error) {
    console.error('[Firebase] Error getting all attendance:', error);
    return [];
  }
}

// =====================================================================
//  Messages Functions
// =====================================================================

/**
 * Send a message
 */
export async function sendMessage(fromUserId, toUserId, text, fromUserName, fromUserService, fromUserPhoto = '') {
  console.log('[Firebase] Sending message from:', fromUserId, 'to:', toUserId);
  try {
    const chatId = [fromUserId, toUserId].sort().join('_');
    
    await addDoc(collection(db, 'messages'), {
      chatId,
      fromUserId,
      toUserId,
      fromUserName: fromUserName || '',
      fromUserService: fromUserService || '',
      fromUserPhoto: fromUserPhoto || '',
      text,
      read: false,
      createdAt: serverTimestamp()
    });
    
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error sending message:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get messages for a chat
 */
export async function getChatMessages(userId1, userId2) {
  console.log('[Firebase] Getting messages between:', userId1, userId2);
  try {
    const chatId = [userId1, userId2].sort().join('_');
    const q = query(
      collection(db, 'messages'),
      where('chatId', '==', chatId)
    );
    const snapshot = await getDocs(q);
    const messages = [];
    snapshot.forEach(doc => {
      messages.push({ id: doc.id, ...doc.data() });
    });
    messages.sort((a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0));
    return messages;
  } catch (error) {
    console.error('[Firebase] Error getting messages:', error);
    return [];
  }
}

/**
 * Listen to messages in real-time
 */
export function onMessagesUpdate(userId1, userId2, callback) {
  const chatId = [userId1, userId2].sort().join('_');
  const q = query(
    collection(db, 'messages'),
    where('chatId', '==', chatId)
  );
  return onSnapshot(q, (snapshot) => {
    const messages = [];
    snapshot.forEach(doc => {
      messages.push({ id: doc.id, ...doc.data() });
    });
    messages.sort((a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0));
    callback(messages);
  }, (error) => {
    console.error('[Firebase] Messages listener error:', error);
    callback([]);
  });
}

// =====================================================================
//  Notifications Functions
// =====================================================================

/**
 * Add a notification
 */
export async function addNotification(userId, notification) {
  console.log('[Firebase] Adding notification for:', userId);
  try {
    await addDoc(collection(db, 'notifications'), {
      userId,
      ...notification,
      read: false,
      createdAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error adding notification:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get notifications for a user
 */
export async function getUserNotifications(userId) {
  console.log('[Firebase] Getting notifications for:', userId);
  try {
    const q = query(
      collection(db, 'notifications'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    const snapshot = await getDocs(q);
    const notifications = [];
    snapshot.forEach(doc => {
      notifications.push({ id: doc.id, ...doc.data() });
    });
    return notifications;
  } catch (error) {
    console.error('[Firebase] Error getting notifications:', error);
    return [];
  }
}

/**
 * Mark notifications as read
 */
export async function markNotificationsRead(userId) {
  console.log('[Firebase] Marking notifications as read for:', userId);
  try {
    const q = query(
      collection(db, 'notifications'),
      where('userId', '==', userId),
      where('read', '==', false)
    );
    
    const snapshot = await getDocs(q);
    const updates = [];
    snapshot.forEach(doc => {
      updates.push(updateDoc(doc.ref, { read: true }));
    });
    
    await Promise.all(updates);
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error marking notifications:', error);
    return { success: false, error: error.message };
  }
}

// =====================================================================
//  Storage Functions
// =====================================================================

/**
 * Upload a file to Firebase Storage
 */
export async function uploadFile(path, file) {
  console.log('[Firebase] Uploading file to:', path);
  try {
    const storageRef = ref(storage, path);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);
    console.log('[Firebase] File uploaded, URL:', url);
    return { success: true, url };
  } catch (error) {
    console.error('[Firebase] Error uploading file:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Delete a file from Firebase Storage
 */
export async function deleteFile(path) {
  console.log('[Firebase] Deleting file:', path);
  try {
    const storageRef = ref(storage, path);
    await deleteObject(storageRef);
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error deleting file:', error);
    return { success: false, error: error.message };
  }
}

// =====================================================================
//  Archive Functions
// =====================================================================

/**
 * Get archived items
 */
export async function getArchive(filterService = null) {
  console.log('[Firebase] Getting archive');
  try {
    let q;
    if (filterService && filterService !== 'all') {
      q = query(
        collection(db, 'archive'),
        where('userService', '==', filterService),
        orderBy('archivedAt', 'desc')
      );
    } else {
      q = query(collection(db, 'archive'), orderBy('archivedAt', 'desc'));
    }
    
    const snapshot = await getDocs(q);
    const items = [];
    snapshot.forEach(doc => {
      items.push({ id: doc.id, ...doc.data() });
    });
    return items;
  } catch (error) {
    console.error('[Firebase] Error getting archive:', error);
    return [];
  }
}

// =====================================================================
//  Training/Learning Functions
// =====================================================================

/**
 * Get all training videos
 */
export async function getTrainingVideos() {
  console.log('[Firebase] Getting training videos');
  try {
    const q = query(collection(db, 'training'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    const videos = [];
    snapshot.forEach(doc => {
      videos.push({ id: doc.id, ...doc.data() });
    });
    return videos;
  } catch (error) {
    console.error('[Firebase] Error getting training videos:', error);
    return [];
  }
}

/**
 * Add a training video (admin only)
 */
export async function addTrainingVideo(videoData) {
  console.log('[Firebase] Adding training video:', videoData);
  try {
    const docRef = await addDoc(collection(db, 'training'), {
      ...videoData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('[Firebase] Error adding training video:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Update a training video (admin only)
 */
export async function updateTrainingVideo(videoId, videoData) {
  console.log('[Firebase] Updating training video:', videoId);
  try {
    await updateDoc(doc(db, 'training', videoId), {
      ...videoData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error updating training video:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Delete a training video (admin only)
 */
export async function deleteTrainingVideo(videoId) {
  console.log('[Firebase] Deleting training video:', videoId);
  try {
    await deleteDoc(doc(db, 'training', videoId));
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error deleting training video:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get a single training video by ID
 */
export async function getTrainingVideoById(videoId) {
  console.log('[Firebase] Getting training video:', videoId);
  try {
    const videoDoc = await getDoc(doc(db, 'training', videoId));
    if (videoDoc.exists()) {
      return { id: videoDoc.id, ...videoDoc.data() };
    }
    return null;
  } catch (error) {
    console.error('[Firebase] Error getting training video:', error);
    return null;
  }
}

// =====================================================================
//  User Profile Functions
// =====================================================================

/**
 * Get user profile with full details from Firestore
 */
export async function getUserProfile(uid) {
  console.log('[Firebase] Getting user profile for:', uid);
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      return { success: true, data: userDoc.data() };
    }
    return { success: false, error: 'User not found' };
  } catch (error) {
    console.error('[Firebase] Error getting user profile:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get all users (for admin)
 */
export async function getAllUsers() {
  console.log('[Firebase] Getting all users');
  try {
    const snapshot = await getDocs(collection(db, 'users'));
    const users = [];
    snapshot.forEach(doc => {
      users.push({ id: doc.id, ...doc.data() });
    });
    return users;
  } catch (error) {
    console.error('[Firebase] Error getting all users:', error);
    return [];
  }
}

// Export Firebase instances for direct use if needed
export { app, auth, db, storage, serverTimestamp, Timestamp };
