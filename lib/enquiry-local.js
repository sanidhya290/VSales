import { link, mkdir, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';

export async function saveLocalEnquiry(directory, enquiry) {
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const temporary = join(directory, randomUUID() + '.tmp');
  const destination = join(directory, enquiry.id + '.json');
  await writeFile(temporary, JSON.stringify(enquiry, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
  try {
    await link(temporary, destination);
    return true;
  } catch (error) {
    if (error.code === 'EEXIST') return false;
    throw error;
  } finally {
    await unlink(temporary).catch(() => {});
  }
}
