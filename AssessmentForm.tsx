import { AssessmentData } from '../types';

export const dummyIndustrialData: AssessmentData = {
  buildingData: {
    buildingName: 'Pabrik Perakitan PT Anonim Sejahtera',
    buildingFunction: 'Industri',
    totalArea: 18000,
    floors: 1,
    occupancy: 250,
    activityType: 'Produksi dan penyimpanan bahan material logam & plastik',
    fireRisk: 'Tinggi'
  },
  checklists: {
    apar: 'Sebagian',
    hydrant: 'Sebagian',
    pompaReservoir: 'Belum Diuji',
    alarm: 'Tidak Diketahui',
    detektor: 'Sebagian',
    evakuasi: 'Sebagian',
    exitSign: 'Tidak Ada',
    lampuDarurat: 'Tidak Ada',
    aksesPemadam: 'Lengkap',
    pasokanAir: 'Tidak Diketahui',
    panelListrik: 'Sebagian'
  },
  fieldNotes: 'Beberapa APAR ditemukan expired. Pompa hydrant terlihat berkarat. Akses pemadam lebar tapi ada tumpukan barang.',
  evidences: [
    {
      id: '1',
      fileName: 'Foto_APAR_Lobi.jpg',
      category: 'APAR',
      locationNotes: 'Area Lobi Utama'
    },
    {
      id: '2',
      fileName: 'Foto_Pilar_Hydrant.jpg',
      category: 'Hydrant',
      locationNotes: 'Sisi Timur Pabrik'
    }
  ]
};

export const emptyData: AssessmentData = {
  buildingData: {
    buildingName: '',
    buildingFunction: 'Kantor',
    totalArea: 0,
    floors: '',
    occupancy: '',
    activityType: '',
    fireRisk: 'Sedang'
  },
  checklists: {
    apar: 'Tidak Diketahui',
    hydrant: 'Tidak Diketahui',
    pompaReservoir: 'Tidak Diketahui',
    alarm: 'Tidak Diketahui',
    detektor: 'Tidak Diketahui',
    evakuasi: 'Tidak Diketahui',
    exitSign: 'Tidak Diketahui',
    lampuDarurat: 'Tidak Diketahui',
    aksesPemadam: 'Tidak Diketahui',
    pasokanAir: 'Tidak Diketahui',
    panelListrik: 'Tidak Diketahui'
  },
  fieldNotes: '',
  evidences: []
};
