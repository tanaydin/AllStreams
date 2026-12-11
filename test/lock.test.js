const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { tempDir } = require('./helpers');

// The lock keeps its data in profiles.json under the user data folder
function freshLock(t) {
  process.env.ALLSTREAMS_USER_DATA = tempDir(t);
  for (const m of ['../src/main/lock', '../src/main/store']) delete require.cache[require.resolve(m)];
  return require('../src/main/lock');
}

test('no PIN: everything is open', (t) => {
  const lock = freshLock(t);
  assert.equal(lock.hasPin(), false);
  assert.equal(lock.isUnlocked(), true);
  assert.equal(lock.verify('anything'), true);
});

test('PIN is stored only as a hash and verified', (t) => {
  const lock = freshLock(t);
  assert.equal(lock.setPin('12'), false); // too short
  assert.equal(lock.setPin('abcd'), false);
  assert.equal(lock.setPin('4821'), true);
  const file = fs.readFileSync(path.join(process.env.ALLSTREAMS_USER_DATA, 'profiles.json'), 'utf8');
  assert.ok(!file.includes('4821'), 'PIN must not be stored in plain text');
  assert.equal(lock.verify('4821'), true);
  assert.equal(lock.verify('4822'), false);
  assert.equal(lock.verify(''), false);
});

test('locked groups are hidden only while locked', (t) => {
  const lock = freshLock(t);
  lock.setPin('4821');
  lock.setLockedGroups(['anime']);
  assert.equal(lock.groupHidden('anime'), false); // setting the PIN unlocks the session
  lock.lockNow();
  assert.equal(lock.groupHidden('anime'), true);
  assert.equal(lock.groupHidden('movies'), false);
  lock.unlock();
  assert.equal(lock.groupHidden('anime'), false);
});

test('removing the PIN clears the lock options', (t) => {
  const lock = freshLock(t);
  lock.setPin('4821');
  lock.setPinOnOpen(true);
  lock.setLockedGroups(['anime']);
  assert.equal(lock.pinOnOpen(), true);
  lock.clearPin();
  assert.equal(lock.hasPin(), false);
  assert.equal(lock.pinOnOpen(), false);
  assert.deepEqual(lock.lockedGroups(), []);
});
