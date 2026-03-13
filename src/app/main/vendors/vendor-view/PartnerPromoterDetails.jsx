import { Card, CardContent, CardHeader } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import apiService from "src/app/services/apiService/apiService";

const PartnerPromoterDetails = () => {
  const { vendor_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [promoter, setPromoter] = useState(null);

  const getPartnerPromoter = async () => {
    try {
      setLoading(true);
      const response = await apiService.getPartnerPromoterDetails(vendor_id);
      if (response?.data) {
        setPromoter(response?.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPartnerPromoter();
  }, []);

  return (
    <div className="mt-16">
      <Card>
        <CardHeader title="Promoter" className="bg-primary-color font-medium" />
        <CardContent></CardContent>
      </Card>
    </div>
  );
};

export default PartnerPromoterDetails;
