import { test, expect } from '@playwright/test';

test('user bisa login dan mengirim umpan balik', async ({ page }) => {
  // Login
  await page.goto('/login');
  await page.fill('[data-testid="input-identitas"]', '4444444444');
  await page.fill('[data-testid="input-password"]', '12345');
  await page.click('[data-testid="btn-masuk"]');

  // Verifikasi diarahkan ke halaman users
  await expect(page).toHaveURL(/\/users/);
  await expect(page.getByRole('heading', { name: 'Informasi Laporan', level: 2 })).toBeVisible();

  // Klik menu "Umpan Balik"
  await page.click('a:has-text("Umpan Balik")');

  // Pastikan halaman feedback terbuka
  await expect(page).toHaveURL(/users\/feedback/);
  await expect(page.getByRole('heading', { name: 'Umpan Balik', level: 1 })).toBeVisible();

  // Klik tombol “Beri Penilaian” (button hijau dengan ikon bintang)
  await page.click('a:has-text("Beri Penilaian")');

  // Pastikan halaman form feedback terbuka
  await expect(page).toHaveURL(/feedback-create/);
  await expect(page.locator('h1:text("Beri Umpan Balik")')).toBeVisible();

  // Berikan rating (klik bintang ke-4 misalnya)
  const stars = page.locator('button:text("★")');
  await stars.nth(3).click(); // klik bintang ke-4 dari 5

  // Isi komentar
  await page.fill('textarea[name="comment"]', 'Pelayanan cepat dan hasil perbaikan sangat memuaskan.');

  // Klik tombol "Kirim Umpan Balik"
  await page.click('#submitBtn');

  // Tunggu modal konfirmasi muncul
  const modal = page.locator('#konfirmasiKirimModal');
  await expect(modal).toBeVisible();

  // Konfirmasi pengiriman (klik “Ya, Kirim”)
  await page.click('#lanjutKirimBtn');

  // Verifikasi toast sukses muncul
  const toast = page.locator('#toast');
  await expect(toast).toBeVisible();
  await expect(toast.locator('#toastMessage')).toContainText('Umpan balik berhasil');

  // Verifikasi diarahkan kembali ke halaman feedback
  await expect(page).toHaveURL(/users\/feedback/);
});
