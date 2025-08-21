package com.iristravel.service;

import com.iristravel.model.Package;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class PackageService {
    public List<Package> getPackages() {
        List<Package> list = new ArrayList<>();
        list.add(new Package(
                "1",
                "Tropical Beach Escape",
                "Relax on Sri Lanka's pristine beaches with crystal clear waters and golden sands.",
                "USD 1,200",
                "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1600&auto=format&fit=crop"
        ));
        list.add(new Package(
                "2",
                "Cultural Triangle Tour",
                "Explore ancient wonders: Sigiriya Rock Fortress, Dambulla Cave Temple, and Kandy's Sacred Tooth Relic.",
                "USD 900",
                "https://images.unsplash.com/photo-1602872029708-84bb7a2bf5b8?q=80&w=1600&auto=format&fit=crop"
        ));
        list.add(new Package(
                "3",
                "Hill Country Retreat",
                "Journey through misty tea estates, scenic mountain railways, and cool highland landscapes.",
                "USD 1,100",
                "https://images.unsplash.com/photo-1541423239698-536e8b80f0c7?q=80&w=1600&auto=format&fit=crop"
        ));
        list.add(new Package(
                "4",
                "Wildlife Safari Adventure",
                "Discover elephants, leopards, and exotic birds in Yala and Udawalawe National Parks.",
                "USD 1,400",
                "https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1600&auto=format&fit=crop"
        ));
        list.add(new Package(
                "5",
                "Coastal Heritage Trail",
                "Visit historic Galle Fort, ancient fishing villages, and pristine southern beaches.",
                "USD 1,000",
                "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1600&auto=format&fit=crop"
        ));
        list.add(new Package(
                "6",
                "Luxury Wellness Escape",
                "Rejuvenate with Ayurvedic treatments, yoga sessions, and spa therapies in serene settings.",
                "USD 1,800",
                "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1600&auto=format&fit=crop"
        ));
        return list;
    }
}


