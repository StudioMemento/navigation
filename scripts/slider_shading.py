"""Contact shadow and spatial quantization shared by the Home and Services decks."""

import numpy as np
from PIL import Image, ImageFilter

def smooth(x):
    t = np.clip(x, 0, 1)
    return t * t * (3 - 2 * t)

def transmission(t):
    # A short contact shadow sits inside a broad charcoal penumbra. A separate
    # exterior ramp conceals the far tip. All three are computed in float.
    tight = .94 * (1 - smooth(t / .125))
    broad = .73 * (1 - smooth(t / .385))
    outer = smooth((t - .53) / .455)
    return (1 - tight) * (1 - broad) * (1 - outer) * smooth(t / .018)

def wing(photo, suffix, seed, *, horizontal=False):
    w, h = photo.size
    distance = (np.linspace(0, 1, w, dtype=np.float32)[None, :] if horizontal
                else np.linspace(0, 1, h, dtype=np.float32)[:, None])
    if suffix == 'before':
        distance = 1 - distance
    transmission_map = transmission(distance)
    sharp = np.asarray(photo, dtype=np.float32)
    soft = np.asarray(photo.filter(ImageFilter.GaussianBlur(radius=w*.0028)), dtype=np.float32)
    diffusion = .78 * (1 - smooth(distance/.45)) + .22 * smooth((distance-.60)/.4)
    grey = sharp + (soft - sharp) * diffusion
    value = 9 + (.84 * grey - 9) * transmission_map
    # Spatially decorrelated quantization *after* blending in output space.
    # Preserve the exact #090909 endpoints and prevent a lossy chroma pass.
    rng = np.random.default_rng(seed)
    noise = rng.random((h,w),dtype=np.float32) - .5
    noise -= (np.roll(noise,1,axis=0)+np.roll(noise,1,axis=1))*.35
    support = smooth(transmission_map/.09)
    value = np.clip(np.floor(value + .5 + noise * 1.95 * support),0,255).astype('uint8')
    return Image.fromarray(value)
