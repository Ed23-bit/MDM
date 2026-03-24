import { useState, createContext, useContext, ReactNode } from "react";

// Types
export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "doctor" | "receptionist";
  status: "active" | "inactive";
  createdAt: string;
}

export interface Patient {
  id: string;
  name: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string;
  gender: "M" | "F" | "O";
  address: string;
  bloodType: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  status: "pendiente" | "confirmada" | "cancelada" | "completada";
  notes: string;
}

export interface MedicalService {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // minutes
  category: string;
  active: boolean;
}

export interface Invoice {
  id: string;
  appointmentId: string;
  patientName: string;
  serviceName: string;
  amount: number;
  tax: number;
  total: number;
  status: "pendiente" | "pagada" | "anulada";
  createdAt: string;
}

// Seed data
const seedUsers: User[] = [
  { id: "u1", name: "Dr. Carlos Méndez", email: "carlos@healthtools.com", role: "admin", status: "active", createdAt: "2026-02-26" },
  { id: "u2", name: "Dra. María López", email: "maria@healthtools.com", role: "doctor", status: "active", createdAt: "2026-02-27" },
  { id: "u3", name: "Ana Torres", email: "ana@healthtools.com", role: "receptionist", status: "active", createdAt: "2026-02-28" },
  { id: "u4", name: "Dr. Roberto Díaz", email: "roberto@healthtools.com", role: "doctor", status: "inactive", createdAt: "2026-03-01" },
];

const seedPatients: Patient[] = [
  { id: "p1", name: "Juan", lastName: "Pérez García", email: "juan@email.com", phone: "809-555-0101", dob: "1990-05-15", gender: "M", address: "Calle 1, Santo Domingo", bloodType: "O+", createdAt: "2026-03-01" },
  { id: "p2", name: "Laura", lastName: "Martínez Ruiz", email: "laura@email.com", phone: "809-555-0102", dob: "1985-11-22", gender: "F", address: "Av. 27 de Febrero", bloodType: "A+", createdAt: "2026-03-02" },
  { id: "p3", name: "Pedro", lastName: "Sánchez Mora", email: "pedro@email.com", phone: "809-555-0103", dob: "1978-03-08", gender: "M", address: "Calle El Conde 45", bloodType: "B-", createdAt: "2026-03-03" },
  { id: "p4", name: "Carmen", lastName: "Rodríguez Vega", email: "carmen@email.com", phone: "809-555-0104", dob: "1995-07-30", gender: "F", address: "Av. Independencia 120", bloodType: "AB+", createdAt: "2026-03-04" },
];

const seedServices: MedicalService[] = [
  { id: "s1", name: "Consulta General", description: "Evaluación médica general", price: 1500, duration: 30, category: "General", active: true },
  { id: "s2", name: "Consulta Especializada", description: "Consulta con especialista", price: 2500, duration: 45, category: "Especialidad", active: true },
  { id: "s3", name: "Laboratorio Básico", description: "Análisis de sangre y orina", price: 3000, duration: 15, category: "Laboratorio", active: true },
  { id: "s4", name: "Electrocardiograma", description: "Estudio cardíaco ECG", price: 2000, duration: 20, category: "Diagnóstico", active: true },
  { id: "s5", name: "Radiografía", description: "Imagen por rayos X", price: 1800, duration: 15, category: "Diagnóstico", active: true },
];

const seedAppointments: Appointment[] = [
  { id: "a1", patientId: "p1", patientName: "Juan Pérez García", doctorId: "u2", doctorName: "Dra. María López", serviceId: "s1", serviceName: "Consulta General", date: "2026-03-24", time: "09:00", status: "confirmada", notes: "Control mensual" },
  { id: "a2", patientId: "p2", patientName: "Laura Martínez Ruiz", doctorId: "u2", doctorName: "Dra. María López", serviceId: "s2", serviceName: "Consulta Especializada", date: "2026-03-24", time: "10:00", status: "pendiente", notes: "" },
  { id: "a3", patientId: "p3", patientName: "Pedro Sánchez Mora", doctorId: "u1", doctorName: "Dr. Carlos Méndez", serviceId: "s3", serviceName: "Laboratorio Básico", date: "2026-03-25", time: "08:30", status: "confirmada", notes: "Ayuno 12h" },
  { id: "a4", patientId: "p4", patientName: "Carmen Rodríguez Vega", doctorId: "u1", doctorName: "Dr. Carlos Méndez", serviceId: "s1", serviceName: "Consulta General", date: "2026-03-25", time: "11:00", status: "pendiente", notes: "" },
  { id: "a5", patientId: "p1", patientName: "Juan Pérez García", doctorId: "u2", doctorName: "Dra. María López", serviceId: "s4", serviceName: "Electrocardiograma", date: "2026-03-26", time: "14:00", status: "cancelada", notes: "Reagendar" },
];

const seedInvoices: Invoice[] = [
  { id: "inv1", appointmentId: "a1", patientName: "Juan Pérez García", serviceName: "Consulta General", amount: 1500, tax: 270, total: 1770, status: "pagada", createdAt: "2026-03-24" },
  { id: "inv2", appointmentId: "a3", patientName: "Pedro Sánchez Mora", serviceName: "Laboratorio Básico", amount: 3000, tax: 540, total: 3540, status: "pendiente", createdAt: "2026-03-25" },
];

function loadFromStorage<T>(key: string, seed: T[]): T[] {
  try {
    const data = localStorage.getItem(key);
    if (data) return JSON.parse(data);
  } catch {}
  return seed;
}

function saveToStorage<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}

interface StoreContextType {
  // Auth
  currentUser: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  // Users
  users: User[];
  addUser: (u: Omit<User, "id" | "createdAt">) => void;
  updateUser: (id: string, u: Partial<User>) => void;
  deleteUser: (id: string) => void;
  // Patients
  patients: Patient[];
  addPatient: (p: Omit<Patient, "id" | "createdAt">) => void;
  updatePatient: (id: string, p: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
  // Appointments
  appointments: Appointment[];
  addAppointment: (a: Omit<Appointment, "id">) => void;
  updateAppointment: (id: string, a: Partial<Appointment>) => void;
  // Services
  services: MedicalService[];
  addService: (s: Omit<MedicalService, "id">) => void;
  updateService: (id: string, s: Partial<MedicalService>) => void;
  // Invoices
  invoices: Invoice[];
  addInvoice: (i: Omit<Invoice, "id" | "createdAt">) => void;
  updateInvoice: (id: string, i: Partial<Invoice>) => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const u = localStorage.getItem("ht_currentUser");
      return u ? JSON.parse(u) : null;
    } catch { return null; }
  });
  const [users, setUsers] = useState<User[]>(() => loadFromStorage("ht_users", seedUsers));
  const [patients, setPatients] = useState<Patient[]>(() => loadFromStorage("ht_patients", seedPatients));
  const [appointments, setAppointments] = useState<Appointment[]>(() => loadFromStorage("ht_appointments", seedAppointments));
  const [services, setServices] = useState<MedicalService[]>(() => loadFromStorage("ht_services", seedServices));
  const [invoices, setInvoices] = useState<Invoice[]>(() => loadFromStorage("ht_invoices", seedInvoices));

  const save = <T,>(key: string, data: T[]) => saveToStorage(key, data);

  const login = (email: string, _password: string) => {
    const user = users.find(u => u.email === email && u.status === "active");
    if (user) {
      setCurrentUser(user);
      localStorage.setItem("ht_currentUser", JSON.stringify(user));
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("ht_currentUser");
  };

  const uid = () => crypto.randomUUID().slice(0, 8);
  const today = () => new Date().toISOString().split("T")[0];

  const addUser = (u: Omit<User, "id" | "createdAt">) => {
    const next = [...users, { ...u, id: uid(), createdAt: today() }];
    setUsers(next); save("ht_users", next);
  };
  const updateUser = (id: string, u: Partial<User>) => {
    const next = users.map(x => x.id === id ? { ...x, ...u } : x);
    setUsers(next); save("ht_users", next);
  };
  const deleteUser = (id: string) => {
    const next = users.filter(x => x.id !== id);
    setUsers(next); save("ht_users", next);
  };

  const addPatient = (p: Omit<Patient, "id" | "createdAt">) => {
    const next = [...patients, { ...p, id: uid(), createdAt: today() }];
    setPatients(next); save("ht_patients", next);
  };
  const updatePatient = (id: string, p: Partial<Patient>) => {
    const next = patients.map(x => x.id === id ? { ...x, ...p } : x);
    setPatients(next); save("ht_patients", next);
  };
  const deletePatient = (id: string) => {
    const next = patients.filter(x => x.id !== id);
    setPatients(next); save("ht_patients", next);
  };

  const addAppointment = (a: Omit<Appointment, "id">) => {
    const next = [...appointments, { ...a, id: uid() }];
    setAppointments(next); save("ht_appointments", next);
  };
  const updateAppointment = (id: string, a: Partial<Appointment>) => {
    const next = appointments.map(x => x.id === id ? { ...x, ...a } : x);
    setAppointments(next); save("ht_appointments", next);
  };

  const addService = (s: Omit<MedicalService, "id">) => {
    const next = [...services, { ...s, id: uid() }];
    setServices(next); save("ht_services", next);
  };
  const updateService = (id: string, s: Partial<MedicalService>) => {
    const next = services.map(x => x.id === id ? { ...x, ...s } : x);
    setServices(next); save("ht_services", next);
  };

  const addInvoice = (i: Omit<Invoice, "id" | "createdAt">) => {
    const next = [...invoices, { ...i, id: uid(), createdAt: today() }];
    setInvoices(next); save("ht_invoices", next);
  };
  const updateInvoice = (id: string, i: Partial<Invoice>) => {
    const next = invoices.map(x => x.id === id ? { ...x, ...i } : x);
    setInvoices(next); save("ht_invoices", next);
  };

  return (
    <StoreContext.Provider value={{
      currentUser, isLoggedIn: !!currentUser, login, logout,
      users, addUser, updateUser, deleteUser,
      patients, addPatient, updatePatient, deletePatient,
      appointments, addAppointment, updateAppointment,
      services, addService, updateService,
      invoices, addInvoice, updateInvoice,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
