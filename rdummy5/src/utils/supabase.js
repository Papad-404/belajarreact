import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function getNetworkRecords(limit = 500) {
  const { data, error } = await supabase
    .from('DataPelanggan')
    .select('no, id_pelanggan, bulan, periode_bulan, tanggal_aktivasi, wilayah, kecamatan, kategori_layanan, operator, jenis_perangkat, merek_tipe, kode_paket, paket_langganan, wifi_band, security_ssid, max_downlink, max_uplink, status')
    .order('id_pelanggan', { ascending: true })
    .limit(limit);

  if (error) {
    throw error;
  }

  return data ?? [];
}