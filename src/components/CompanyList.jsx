import React from 'react';
import { MapPin, Phone, ExternalLink } from 'lucide-react';

const CompanyCard = ({ company }) => (
    <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100 flex flex-col justify-between h-full">
        <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{company.name_of_store}</h3>

            <div className="space-y-2 text-gray-600">
                {company.store_address && (
                    <div className="flex items-start gap-2">
                        <MapPin className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{company.store_address}</span>
                    </div>
                )}

                {company.contact_cell_phone_number && (
                    <div className="flex items-center gap-2">
                        <Phone className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-sm">{company.contact_cell_phone_number}</span>
                    </div>
                )}
            </div>
        </div>

        {company.link_to_googlemaps && (
            <a
                href={company.link_to_googlemaps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center gap-2 text-blue-600 hovered:text-blue-800 font-medium text-sm transition-colors"
            >
                <ExternalLink className="w-4 h-4" />
                View on Google Maps
            </a>
        )}
    </div>
);

const CompanyList = ({ companies }) => {
    if (!companies || companies.length === 0) {
        return (
            <div className="text-center py-10 text-gray-500">
                No companies found. Try a different city.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
            {companies.map((company, index) => (
                <CompanyCard key={index} company={company} />
            ))}
        </div>
    );
};

export default CompanyList;
