export const paceAudioStream = (chunks, sendFn, interval = 100) => {
  let i = 0;
  const timer = setInterval(() => {
    if (i < chunks.length) {
      sendFn(chunks[i]);
      i++;
    } else {
      clearInterval(timer);
    }
  }, interval);
};
