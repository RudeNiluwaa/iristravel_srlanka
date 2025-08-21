package com.iristravel.service;

import com.iristravel.model.About;
import org.springframework.stereotype.Service;

@Service
public class AboutService {
    public About getAbout() {
        return new About(
                "About Iris Travel",
                "We create unforgettable journeys across Sri Lanka, blending culture, adventure, and relaxation."
        );
    }
}


