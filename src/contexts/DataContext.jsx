
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { useNotifications } from '@/contexts/NotificationContext';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

const dummyData = [
  {
    id: 'h1',
    type: 'hadith',
    arabic_text: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
    urdu_translation: 'اعمال نیتوں پر منحصر ہیں',
    reference_full: 'Sahih al-Bukhari 1',
    in_book_reference: 'Book 1, Hadith 1',
    hadith_number: '1',
    source_link: 'https://sunnah.com/bukhari/1',
    note: 'The first hadith in Sahih al-Bukhari, emphasizing the importance of intention.',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    created_by: 'Admin User'
  },
  {
    id: 'q1',
    type: 'ayat',
    arabic_text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
    urdu_translation: 'اللہ وہ ہے جس کے سوا کوئی معبود نہیں، وہ زندہ اور قائم رکھنے والا ہے۔',
    quran_reference: 'Al-Baqarah:255',
    surah_name: 'Al-Baqarah',
    ayat_number: '255',
    source_link: 'https://quran.com/2/255',
    note: 'Ayat al-Kursi, the Verse of the Throne.',
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    created_by: 'Admin User'
  },
  {
    id: 'h2',
    type: 'hadith',
    arabic_text: 'الدِّينُ النَّصِيحَةُ',
    urdu_translation: 'دین خیر خواہی کا نام ہے۔',
    reference_full: 'Sahih Muslim 55a',
    in_book_reference: 'Book 1, Hadith 100',
    hadith_number: '55a',
    source_link: 'https://sunnah.com/muslim:55a',
    note: 'A foundational hadith about the nature of the religion.',
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    created_by: 'Admin User'
  }
];

export const DataProvider = ({ children }) => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { addNotification } = useNotifications();

  const seedData = useCallback(() => {
    localStorage.setItem('entries', JSON.stringify(dummyData));
    setEntries(dummyData);
  }, []);

  useEffect(() => {
    try {
      const savedEntries = JSON.parse(localStorage.getItem('entries') || '[]');
      setEntries(savedEntries);
    } catch (error) {
      console.error("Failed to load entries from localStorage", error);
      setEntries([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshData = () => {
    setLoading(true);
    try {
      const savedEntries = JSON.parse(localStorage.getItem('entries') || '[]');
      setEntries(savedEntries);
    } catch (error) {
      console.error("Failed to refresh entries from localStorage", error);
    } finally {
      setLoading(false);
    }
  };

  const addEntry = async (entryData) => {
    try {
      const newEntry = {
        id: `entry_${Date.now()}`,
        created_at: new Date().toISOString(),
        created_by: 'Admin User',
        ...entryData
      };
      
      const updatedEntries = [newEntry, ...entries];
      setEntries(updatedEntries);
      localStorage.setItem('entries', JSON.stringify(updatedEntries));
      
      addNotification({
        type: 'success',
        title: 'Content Added',
        message: `New ${entryData.type} entry has been successfully added.`
      });
      
      toast({
        title: "Success!",
        description: `${entryData.type === 'hadith' ? 'Hadith' : 'Ayat'} added successfully.`,
      });
      
      return { success: true, data: newEntry };
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add content. Please try again.",
        variant: "destructive",
      });
      return { success: false, error: error.message };
    }
  };

  const importEntries = async (newEntries) => {
    try {
      const entriesWithIds = newEntries.map(entry => ({
        id: `entry_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        created_at: new Date().toISOString(),
        created_by: 'Admin User',
        ...entry
      }));

      const updatedEntries = [...entriesWithIds, ...entries];
      setEntries(updatedEntries);
      localStorage.setItem('entries', JSON.stringify(updatedEntries));

      toast({
        title: "Import Successful",
        description: `${newEntries.length} entries have been imported.`,
        variant: "success",
      });

      return { success: true, count: newEntries.length };
    } catch (error) {
      toast({
        title: "Import Error",
        description: "An error occurred during the import process.",
        variant: "destructive",
      });
      return { success: false, error: error.message };
    }
  };

  const updateEntry = async (id, updatedData) => {
    try {
      const updatedEntries = entries.map(entry => 
        entry.id === id ? { ...entry, ...updatedData, updated_at: new Date().toISOString() } : entry
      );
      setEntries(updatedEntries);
      localStorage.setItem('entries', JSON.stringify(updatedEntries));
      
      toast({
        title: "Success!",
        description: "Entry updated successfully.",
      });
      
      return { success: true };
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update entry.",
        variant: "destructive",
      });
      return { success: false, error: error.message };
    }
  };

  const deleteEntry = async (id) => {
    try {
      const updatedEntries = entries.filter(entry => entry.id !== id);
      setEntries(updatedEntries);
      localStorage.setItem('entries', JSON.stringify(updatedEntries));
      
      toast({
        title: "Entry Deleted",
        description: "The entry has been successfully deleted.",
      });
      
      return { success: true };
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete entry.",
        variant: "destructive",
      });
      return { success: false, error: error.message };
    }
  };

  const getEntryById = (id) => {
    return entries.find(entry => entry.id === id);
  };

  const value = {
    entries,
    loading,
    addEntry,
    updateEntry,
    deleteEntry,
    getEntryById,
    refreshData,
    seedData,
    importEntries,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
